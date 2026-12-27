// Self-hosted server for the study hub: serves the static site and stores each
// account's progress in JSON files. No dependencies beyond Node itself.
//
//   GET  /api/session      -> { user, setup, sso }   setup is true until there is an account;
//                             sso is the OpenID Connect provider's name, or null
//   POST /api/setup        <- { code, name, password }
//   POST /api/login        <- { name, password }
//   POST /api/logout       <- {}
//   GET  /api/oidc/login   -> 302 to the OpenID Connect provider, which returns to /api/oidc/callback
//   GET  /api/state        -> { user, keys: { name: { rev, value } } }
//   PUT  /api/state/:name  <- { baseRev, value }   (value null = cleared)
//                          -> 200 { rev } or 409 { rev, value } if another device wrote first
//   GET  /healthz          -> ok
//
//   node server.js add-user NAME       create an account (asks for the password)
//   node server.js set-password NAME   change a password and sign out its devices

const http = require('http');
const fs = require('fs');
const path = require('path');
const createAuth = require('./auth');
const createOidc = require('./oidc');
const { readJson, writeJson } = require('./files');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '0.0.0.0';
const SITE_DIR = path.resolve(process.env.SITE_DIR || path.join(__dirname, '..'));
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, '..', 'data'));
const MAX_BODY = 10 * 1024 * 1024;

// Only these are ever served or stored
const SITE_PATHS = /^\/(index\.html|login\.html|manifest\.json|sw\.js|(css|js|fonts|icons)\/[\w./-]+)$/;
const STATE_KEYS = new Set([
    'isc2-ai-security-progress', 'isc2-reading', 'isc2-marks', 'isc2-exam-date',
    'isc2-quiz-in-progress', 'isc2-quiz-length', 'isc2-exam-in-progress',
    'flashcard-srs', 'flashcard-log', 'daily-goals-v2', 'daily-goals-custom'
]);
const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2'
};

fs.mkdirSync(path.join(DATA_DIR, 'state'), { recursive: true });
const auth = createAuth(DATA_DIR);
const oidc = createOidc(process.env);
const OIDC_COOKIE = 'study_oidc'; // the sign-in under way in this browser

const stateFile = user => path.join(DATA_DIR, 'state', user.id + '.json');
const readState = user => readJson(stateFile(user), {});

function sendJson(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
}

const fail = (status, message) => Object.assign(new Error(message), { status });

function readBody(req, limit) {
    // Requiring JSON makes browsers block writes sent from other websites
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) throw fail(415, 'Send application/json');
    return new Promise((resolve, reject) => {
        const chunks = [];
        let size = 0;
        req.on('data', chunk => {
            size += chunk.length;
            if (size <= limit) chunks.push(chunk); // past the limit, drain and discard
        });
        req.on('end', () => {
            if (size > limit) return reject(fail(413, 'Too large'));
            let body = null;
            try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { /* handled below */ }
            if (body && typeof body === 'object') resolve(body); else reject(fail(400, 'Invalid JSON'));
        });
        req.on('error', reject);
    });
}

async function putState(req, res, user, key) {
    if (!STATE_KEYS.has(key)) throw fail(404, 'Unknown key');
    const { baseRev, value } = await readBody(req, MAX_BODY);
    if (!Number.isInteger(baseRev) || !(value === null || typeof value === 'string')) throw fail(400, 'Expected { baseRev, value }');
    // No await from here on, so two devices can't interleave
    const state = readState(user);
    const current = state[key] || { rev: 0, value: null };
    if (baseRev !== current.rev) return sendJson(res, 409, current);
    writeJson(stateFile(user), { ...state, [key]: { rev: current.rev + 1, value } });
    sendJson(res, 200, { rev: current.rev + 1 });
}

function redirect(res, location) {
    res.writeHead(302, { Location: location, 'Cache-Control': 'no-store' });
    res.end();
}

async function handleOidc(req, res, route) {
    try {
        if (route === 'GET /api/oidc/login') {
            const { url, pending } = await oidc.start();
            auth.setCookie(req, res, OIDC_COOKIE, pending, 600);
            return redirect(res, url);
        }
        const pending = auth.readCookie(req, OIDC_COOKIE);
        auth.setCookie(req, res, OIDC_COOKIE, '', 0);
        const person = await oidc.finish(new URL(req.url, 'http://localhost').searchParams, pending);
        auth.startSession(req, res, auth.oidcUser(person));
        redirect(res, '/');
    } catch (e) {
        console.error('OpenID Connect sign-in failed:', e.message, e.cause?.message || '');
        redirect(res, '/login.html?error=' + (e.status === 409 ? 'taken' : 'sso'));
    }
}

async function handleApi(req, res, route) {
    if (route === 'GET /api/session') {
        return sendJson(res, 200, { user: auth.currentUser(req, res)?.name || null, setup: auth.needsSetup(), sso: oidc?.name || null });
    }
    if (oidc && (route === 'GET /api/oidc/login' || route === 'GET /api/oidc/callback')) return handleOidc(req, res, route);
    if (route === 'POST /api/setup' || route === 'POST /api/login') {
        const { code, name, password } = await readBody(req, 4096);
        const user = route.endsWith('setup') ? await auth.setup(code, name, password) : await auth.login(name, password);
        auth.startSession(req, res, user);
        return sendJson(res, 200, { user: user.name });
    }
    if (route === 'POST /api/logout') {
        await readBody(req, 4096);
        auth.endSession(req, res);
        return sendJson(res, 200, {});
    }
    const user = auth.currentUser(req, res);
    // A tab left open from another account must not write into this one
    const expected = req.headers['x-study-user'];
    if (!user || (expected && expected !== user.id)) throw fail(401, 'Sign in first');
    if (route === 'GET /api/state') return sendJson(res, 200, { user, keys: readState(user) });
    if (route.startsWith('PUT /api/state/')) return putState(req, res, user, route.slice('PUT /api/state/'.length));
    throw fail(404, 'Not found');
}

function serveFile(req, res, urlPath) {
    const name = urlPath === '/' ? '/index.html' : urlPath;
    if (!SITE_PATHS.test(name) || name.includes('..')) return sendJson(res, 404, { error: 'Not found' });
    const file = path.join(SITE_DIR, name);
    fs.stat(file, (err, stat) => {
        if (err || !stat.isFile()) return sendJson(res, 404, { error: 'Not found' });
        const headers = {
            'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream',
            'Cache-Control': 'no-cache',
            'Last-Modified': stat.mtime.toUTCString()
        };
        const since = Date.parse(req.headers['if-modified-since'] || '');
        if (since >= Math.floor(stat.mtimeMs / 1000) * 1000) {
            res.writeHead(304, headers);
            return res.end();
        }
        res.writeHead(200, { ...headers, 'Content-Length': stat.size });
        if (req.method === 'HEAD') return res.end();
        fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
    });
}

const server = http.createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    // The upstream pages use inline handlers and styles, so those stay allowed
    res.setHeader('Content-Security-Policy',
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
    try {
        const urlPath = req.url.split('?')[0];
        if (urlPath === '/healthz') { res.writeHead(200); return res.end('ok'); }
        if (urlPath.startsWith('/api/')) return await handleApi(req, res, `${req.method} ${urlPath}`);
        if (req.method !== 'GET' && req.method !== 'HEAD') throw fail(405, 'Method not allowed');
        serveFile(req, res, urlPath);
    } catch (e) {
        if (!e.status) console.error(e);
        if (!res.headersSent) sendJson(res, e.status || 500, { error: e.status ? e.message : 'Server error' });
        else res.destroy();
    }
});

// Ask without showing what is typed; also accepts a piped password
function askPassword() {
    return new Promise((resolve, reject) => {
        const input = process.stdin;
        const tty = input.isTTY;
        let text = '';
        process.stderr.write('Password: ');
        if (tty) input.setRawMode(true);
        input.setEncoding('utf8');
        const finish = () => {
            if (tty) input.setRawMode(false);
            input.pause();
            process.stderr.write('\n');
            resolve(text);
        };
        input.on('data', chunk => {
            for (const char of chunk) {
                if (char === '\r' || char === '\n' || char === '\u0004') { input.removeAllListeners(); return finish(); }
                if (char === '\u0003') { if (tty) input.setRawMode(false); return reject(new Error('Cancelled')); }
                if (char === '\u007f' || char === '\b') text = text.slice(0, -1);
                else text += char;
            }
        });
        input.on('end', finish);
    });
}

async function main([command, name]) {
    if (command) {
        if (!['add-user', 'set-password'].includes(command) || !name) throw new Error('Usage: node server.js [add-user NAME | set-password NAME]');
        const password = await askPassword();
        await (command === 'add-user' ? auth.addUser(name, password) : auth.setPassword(name, password));
        console.log(command === 'add-user' ? `Created ${name.toLowerCase()}.` : `Password changed. ${name.toLowerCase()} is signed out everywhere.`);
        return;
    }
    server.listen(PORT, HOST, () => {
        console.log(`Study hub on http://${HOST}:${server.address().port}, data in ${DATA_DIR}`);
        if (auth.needsSetup()) console.log(`No account yet. Open the site and create one with setup code: ${auth.setupCode}`);
    });
    ['SIGTERM', 'SIGINT'].forEach(signal => process.on(signal, () => {
        server.close(() => process.exit(0));
        server.closeAllConnections();
    }));
}

main(process.argv.slice(2)).catch(e => { console.error(e.message); process.exit(1); });
