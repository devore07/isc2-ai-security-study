// Accounts and sign-in sessions, kept in two small JSON files in the data folder.
// Passwords are stored as salted scrypt hashes; session tokens as SHA-256 hashes.

const crypto = require('crypto');
const path = require('path');
const { promisify } = require('util');
const { readJson, writeJson } = require('./files');

const scrypt = promisify(crypto.scrypt);
const SCRYPT = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const COOKIE = 'study_session';
const DAY = 24 * 60 * 60 * 1000;
const SESSION_DAYS = 90;
const MIN_PASSWORD = 12;

const sha256 = text => crypto.createHash('sha256').update(text).digest('hex');

class AuthError extends Error {
    constructor(status, message) { super(message); this.status = status; }
}

module.exports = function createAuth(dataDir) {
    const usersFile = path.join(dataDir, 'users.json');
    const sessionsFile = path.join(dataDir, 'sessions.json');
    // Read every time, so accounts changed from the command line apply at once
    const readUsers = () => readJson(usersFile, {});
    let sessions = readJson(sessionsFile, {});

    async function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
        return { salt, hash: (await scrypt(password.normalize('NFKC'), Buffer.from(salt, 'hex'), 32, SCRYPT)).toString('hex') };
    }

    function checkNew(name, password) {
        name = String(name || '').trim().toLowerCase();
        if (!/^[a-z0-9][a-z0-9._-]{0,31}$/.test(name)) throw new AuthError(400, 'Use 1 to 32 letters, numbers, dots, dashes or underscores for the username.');
        if (typeof password !== 'string' || password.length < MIN_PASSWORD) throw new AuthError(400, `Use a password of at least ${MIN_PASSWORD} characters.`);
        if (password.length > 256) throw new AuthError(400, 'That password is too long.');
        return name;
    }

    async function addUser(rawName, password) {
        const name = checkNew(rawName, password);
        const credentials = await hashPassword(password);
        const users = readUsers();
        if (Object.hasOwn(users, name)) throw new AuthError(409, 'That username is taken.');
        const user = { id: crypto.randomUUID(), ...credentials };
        writeJson(usersFile, { ...users, [name]: user });
        return { id: user.id, name };
    }

    // Sessions carry a fingerprint of the password hash, so this signs out every device
    async function setPassword(rawName, password) {
        const name = checkNew(rawName, password);
        const credentials = await hashPassword(password);
        const users = readUsers();
        if (!Object.hasOwn(users, name)) throw new AuthError(404, 'No such user.');
        writeJson(usersFile, { ...users, [name]: { ...users[name], ...credentials } });
    }

    // ---- First account ----
    // The code is printed in the server log, so only whoever runs it can claim it

    const setupCode = crypto.randomBytes(5).toString('hex');
    const needsSetup = () => Object.keys(readUsers()).length === 0;
    let settingUp = false;

    async function setup(code, name, password) {
        if (!needsSetup() || settingUp) throw new AuthError(409, 'An account already exists. Sign in instead.');
        throttle('setup');
        const given = Buffer.from(sha256(String(code || '').trim().toLowerCase()));
        if (!crypto.timingSafeEqual(given, Buffer.from(sha256(setupCode)))) {
            recordFailure('setup');
            throw new AuthError(403, 'That setup code is not right. It is in the server log.');
        }
        settingUp = true;
        try { return await addUser(name, password); } finally { settingUp = false; }
    }

    // ---- Slow down password guessing ----

    const WINDOW = 15 * 60 * 1000;
    const failures = new Map(); // key -> timestamps

    function recent(key) {
        const list = (failures.get(key) || []).filter(t => Date.now() - t < WINDOW);
        if (list.length) failures.set(key, list); else failures.delete(key);
        return list.length;
    }
    function throttle(key) {
        if (recent(key) >= 10 || recent('*') >= 100) throw new AuthError(429, 'Too many failed attempts. Try again in 15 minutes.');
    }
    function recordFailure(key) {
        for (const k of [key, '*']) failures.set(k, [...(failures.get(k) || []), Date.now()]);
    }

    async function login(rawName, password) {
        const name = String(rawName || '').trim().toLowerCase().slice(0, 64);
        const key = 'user:' + name;
        throttle(key);
        // Count the attempt before the slow hash, so parallel guesses are limited too
        recordFailure(key);
        const users = readUsers();
        const user = Object.hasOwn(users, name) ? users[name] : null;
        const given = await hashPassword(String(password || '').slice(0, 256), user?.salt || '00'.repeat(16));
        const ok = crypto.timingSafeEqual(Buffer.from(given.hash, 'hex'), Buffer.from(user?.hash || '00'.repeat(32), 'hex'));
        if (!user || !ok) throw new AuthError(401, 'Wrong username or password.');
        failures.delete(key);
        failures.set('*', (failures.get('*') || []).slice(0, -1));
        return { id: user.id, name };
    }

    // ---- Sessions ----

    const cookieToken = req => (req.headers.cookie || '').split(';').map(c => c.trim())
        .find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1);

    function setCookie(req, res, token, maxAge) {
        const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
        res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
    }

    function saveSessions(next) {
        const live = Object.entries(next).filter(([, s]) => Date.now() - s.used < SESSION_DAYS * DAY);
        sessions = Object.fromEntries(live);
        writeJson(sessionsFile, sessions);
    }

    function startSession(req, res, user) {
        const token = crypto.randomBytes(32).toString('base64url');
        const fingerprint = readUsers()[user.name].hash.slice(0, 16);
        saveSessions({ ...sessions, [sha256(token)]: { name: user.name, id: user.id, fingerprint, used: Date.now() } });
        setCookie(req, res, token, SESSION_DAYS * DAY / 1000);
    }

    function currentUser(req, res) {
        const token = cookieToken(req);
        if (!token) return null;
        const id = sha256(token);
        const session = Object.hasOwn(sessions, id) ? sessions[id] : null;
        if (!session || Date.now() - session.used >= SESSION_DAYS * DAY) return null;
        const users = readUsers();
        const user = Object.hasOwn(users, session.name) ? users[session.name] : null;
        if (!user || user.id !== session.id || user.hash.slice(0, 16) !== session.fingerprint) return null;
        if (Date.now() - session.used > DAY) { // renew at most once a day
            saveSessions({ ...sessions, [id]: { ...session, used: Date.now() } });
            setCookie(req, res, token, SESSION_DAYS * DAY / 1000);
        }
        return { id: user.id, name: session.name };
    }

    function endSession(req, res) {
        const { [sha256(cookieToken(req) || '')]: ended, ...rest } = sessions;
        if (ended) saveSessions(rest);
        setCookie(req, res, '', 0);
    }

    return { addUser, setPassword, setup, needsSetup, setupCode, login, startSession, currentUser, endSession };
};
