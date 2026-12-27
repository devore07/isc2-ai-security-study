// Sign-in through a stand-in OpenID Connect provider. Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const http = require('node:http');
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const SITE = 'http://127.0.0.1:18474';
const ISSUER = 'http://127.0.0.1:18475';
const SERVER = path.join(__dirname, '../server/server.js');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'study-hub-oidc-'));
const env = {
    ...process.env, PORT: 18474, HOST: '127.0.0.1', DATA_DIR: dataDir,
    OIDC_ISSUER: ISSUER, OIDC_CLIENT_ID: 'study', OIDC_REDIRECT_URI: SITE + '/api/oidc/callback', OIDC_NAME: 'Test ID'
};
let child, asked, claims; // asked: the last authorization request; claims: overrides for the next ID token

const provider = http.createServer(async (req, res) => {
    if (req.url === '/.well-known/openid-configuration') {
        return res.end(JSON.stringify({ issuer: ISSUER, authorization_endpoint: ISSUER + '/authorize', token_endpoint: ISSUER + '/token', userinfo_endpoint: ISSUER + '/userinfo' }));
    }
    if (req.url === '/userinfo') {
        if (req.headers.authorization !== 'Bearer access') { res.writeHead(401); return res.end('{}'); }
        return res.end(JSON.stringify({ sub: 'person-4', preferred_username: 'erin' }));
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    const form = new URLSearchParams(body);
    const challenge = crypto.createHash('sha256').update(form.get('code_verifier')).digest('base64url');
    if (challenge !== asked.get('code_challenge') || form.get('redirect_uri') !== asked.get('redirect_uri')) { res.writeHead(400); return res.end('{}'); }
    const payload = { iss: ISSUER, aud: 'study', sub: 'person-1', preferred_username: 'Carol', nonce: asked.get('nonce'), exp: Date.now() / 1000 + 60, ...claims };
    res.end(JSON.stringify({ access_token: 'access', id_token: ['{}', JSON.stringify(payload), 'sig'].map(p => Buffer.from(p).toString('base64url')).join('.') }));
});

const get = (url, cookie = '') => fetch(SITE + url, { redirect: 'manual', headers: { Cookie: cookie } });
const cookieOf = (res, name) => res.headers.getSetCookie().find(c => c.startsWith(name + '='))?.split(';')[0];
const state = async cookie => (await get('/api/state', cookie)).json();

async function signIn(overrides = {}, query = {}) {
    claims = overrides;
    const start = await get('/api/oidc/login');
    asked = new URL(start.headers.get('location')).searchParams;
    return get('/api/oidc/callback?' + new URLSearchParams({ code: 'abc', state: asked.get('state'), ...query }), cookieOf(start, 'study_oidc'));
}
function refused(res, why, error = 'sso') {
    assert.equal(res.headers.get('location'), '/login.html?error=' + error, why);
    assert.equal(cookieOf(res, 'study_session'), undefined, why);
}

test.before(async () => {
    await new Promise(resolve => provider.listen(18475, '127.0.0.1', resolve));
    child = spawn(process.execPath, [SERVER], { env, stdio: 'ignore' });
    for (let i = 0; i < 100; i++) {
        if (await fetch(SITE + '/healthz').then(r => r.ok, () => false)) return;
        await new Promise(r => setTimeout(r, 50));
    }
    throw new Error('Server did not start');
});
test.after(async () => {
    await new Promise(resolve => { child.once('exit', resolve); child.kill('SIGTERM'); });
    provider.close();
    provider.closeAllConnections();
    fs.rmSync(dataDir, { recursive: true });
});

test('refuses answers that are forged, stale or meant for another site', async () => {
    refused(await signIn({ nonce: 'other' }), 'nonce');
    refused(await signIn({ aud: 'other' }), 'audience');
    refused(await signIn({ aud: ['study', 'other'] }), 'several audiences');
    refused(await signIn({ iss: 'https://other.example' }), 'issuer');
    refused(await signIn({ exp: 1 }), 'expired');
    refused(await signIn({ exp: undefined }), 'no expiry');
    refused(await signIn({ sub: undefined }), 'no subject');
    refused(await signIn({}, { state: 'other' }), 'state');
    refused(await signIn({}, { iss: 'https://other.example' }), 'issuer in the answer');
    refused(await signIn({}, { code: '', error: 'access_denied' }), 'denied');
    refused(await get('/api/oidc/callback?code=abc&state=' + asked.get('state')), 'another browser');
    refused(await get('/api/oidc/callback?code=abc&state='), 'no state at all');
    assert.deepEqual(await (await get('/api/session')).json(), { user: null, setup: true, sso: 'Test ID' });
});

test('creates one account per person and finds it again after a rename', async () => {
    const first = await signIn();
    assert.equal(first.headers.get('location'), '/');
    const { user } = await state(cookieOf(first, 'study_session'));
    assert.equal(user.name, 'carol');
    const again = await signIn({ preferred_username: 'caroline' });
    assert.deepEqual((await state(cookieOf(again, 'study_session'))).user, user);
    const other = await signIn({ sub: 'person-2', preferred_username: 'dave@example.com' });
    assert.equal((await state(cookieOf(other, 'study_session'))).user.name, 'dave-example.com');
});

test('asks for the username when the ID token leaves it out', async () => {
    refused(await signIn({ sub: 'person-5', preferred_username: undefined }), 'user info for someone else');
    const res = await signIn({ sub: 'person-4', preferred_username: undefined });
    assert.equal((await state(cookieOf(res, 'study_session'))).user.name, 'erin');
});

test('never hands over an existing account with the same username', async () => {
    refused(await signIn({ sub: 'person-3' }), 'taken', 'taken');
});

test('an account without a password cannot be opened with one until it is set', async () => {
    const login = password => fetch(SITE + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'carol', password }) });
    assert.equal((await login('')).status, 401);
    const session = cookieOf(await signIn(), 'study_session');
    assert.equal(spawnSync(process.execPath, [SERVER, 'set-password', 'carol'], { env, input: 'test only passphrase\n' }).status, 0);
    assert.equal((await login('test only passphrase')).status, 200);
    assert.equal((await get('/api/state', session)).status, 401);
    assert.equal((await state(cookieOf(await signIn(), 'study_session'))).user.name, 'carol');
});

test('stops at startup when half configured or not using https', () => {
    for (const change of [{ OIDC_CLIENT_ID: '' }, { OIDC_ISSUER: 'http://id.example.com' }]) {
        assert.equal(spawnSync(process.execPath, [SERVER], { env: { ...env, ...change, PORT: 18476 }, timeout: 5000 }).status, 1);
    }
});
