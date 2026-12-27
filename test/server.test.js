// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PORT = 18473;
const URL_BASE = `http://127.0.0.1:${PORT}`;
const SERVER = path.join(__dirname, '../server/server.js');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'study-hub-'));
const env = { ...process.env, PORT, HOST: '127.0.0.1', DATA_DIR: dataDir };
const PASSWORD = 'test only passphrase';
let child, log, alice, aliceId;

async function start() {
    log = '';
    child = spawn(process.execPath, [SERVER], { env, stdio: ['ignore', 'pipe', 'inherit'] });
    child.stdout.on('data', d => { log += d; });
    for (let i = 0; i < 100; i++) {
        if (await fetch(URL_BASE + '/healthz').then(r => r.ok, () => false)) return;
        await new Promise(r => setTimeout(r, 50));
    }
    throw new Error('Server did not start');
}
const stop = () => new Promise(resolve => { child.once('exit', resolve); child.kill('SIGTERM'); });
const send = (method, url, body, cookie = '', headers = {}) => fetch(URL_BASE + url, {
    method, headers: { 'Content-Type': 'application/json', Cookie: cookie, ...headers }, body: JSON.stringify(body)
});
const post = (url, body, cookie) => send('POST', url, body, cookie);
const put = (key, body, cookie = alice, headers) => send('PUT', '/api/state/' + key, body, cookie, headers);
const getState = cookie => fetch(URL_BASE + '/api/state', { headers: { Cookie: cookie } });
const cookieOf = res => res.headers.get('set-cookie').split(';')[0];
const cli = (args, input) => spawnSync(process.execPath, [SERVER, ...args], { env, input, encoding: 'utf8' });

test.before(start);
test.after(async () => { await stop(); fs.rmSync(dataDir, { recursive: true }); });

test('first account needs the setup code, and only once', async () => {
    assert.equal((await getState('')).status, 401);
    assert.equal((await put('isc2-reading', { baseRev: 0, value: 'x' }, '')).status, 401);
    const code = log.match(/setup code: (\w+)/)[1];
    assert.equal((await post('/api/setup', { code: 'wrong', name: 'alice', password: PASSWORD })).status, 403);
    assert.equal((await post('/api/setup', { code, name: 'alice', password: 'short' })).status, 400);
    const res = await post('/api/setup', { code, name: 'Alice', password: PASSWORD });
    assert.equal(res.status, 200);
    assert.match(res.headers.get('set-cookie'), /HttpOnly; SameSite=Lax/);
    alice = cookieOf(res);
    aliceId = (await (await getState(alice)).json()).user.id;
    assert.equal((await post('/api/setup', { code, name: 'eve', password: PASSWORD })).status, 409);
});

test('saves, rejects stale writes, and survives a restart', async () => {
    assert.deepEqual(await (await put('isc2-reading', { baseRev: 0, value: 'one' })).json(), { rev: 1 });
    const stale = await put('isc2-reading', { baseRev: 0, value: 'stale' });
    assert.equal(stale.status, 409);
    assert.deepEqual(await stale.json(), { rev: 1, value: 'one' });
    await stop();
    await start();
    const { keys } = await (await getState(alice)).json();
    assert.deepEqual(keys['isc2-reading'], { rev: 1, value: 'one' });
});

test('accounts are separate', async () => {
    assert.equal(cli(['add-user', 'bob'], PASSWORD + '\n').status, 0);
    const bob = cookieOf(await post('/api/login', { name: 'bob', password: PASSWORD }));
    assert.deepEqual((await (await getState(bob)).json()).keys, {});
    assert.equal((await put('isc2-reading', { baseRev: 0, value: 'x' }, bob, { 'X-Study-User': aliceId })).status, 401);
});

test('logout and password change end sessions', async () => {
    const other = cookieOf(await post('/api/login', { name: 'alice', password: PASSWORD }));
    await post('/api/logout', {}, other);
    assert.equal((await getState(other)).status, 401);
    assert.equal((await getState(alice)).status, 200);
    assert.equal(cli(['set-password', 'alice'], PASSWORD + ' two\n').status, 0);
    assert.equal((await getState(alice)).status, 401);
    alice = cookieOf(await post('/api/login', { name: 'alice', password: PASSWORD + ' two' }));
});

test('nothing secret is stored in the clear', () => {
    const files = ['users.json', 'sessions.json'].map(f => fs.readFileSync(path.join(dataDir, f), 'utf8')).join();
    assert.ok(!files.includes(PASSWORD) && !files.includes(alice.split('=')[1]));
    assert.equal(fs.statSync(path.join(dataDir, 'users.json')).mode & 0o077, 0);
});

test('refuses unknown keys, other content types and bad bodies', async () => {
    assert.equal((await put('__proto__', { baseRev: 0, value: 'x' })).status, 404);
    assert.equal((await put('isc2-exam-date', { baseRev: 0, value: 'x' }, alice, { 'Content-Type': 'text/plain' })).status, 415);
    assert.equal((await put('isc2-exam-date', { value: 'x' })).status, 400);
    assert.equal((await put('isc2-exam-date', { baseRev: 0, value: 'x'.repeat(11 * 1024 * 1024) })).status, 413);
});

test('serves the site and nothing else', async () => {
    assert.equal((await fetch(URL_BASE + '/')).status, 200);
    assert.equal((await fetch(URL_BASE + '/login.html')).status, 200);
    assert.equal((await (await fetch(URL_BASE + '/api/session')).json()).sso, null);
    assert.equal((await fetch(URL_BASE + '/api/oidc/login')).status, 401);
    for (const p of ['/server/server.js', '/data/users.json', '/users.json', '/js/%2e%2e/README.md', '/.git/config']) {
        assert.equal((await fetch(URL_BASE + p)).status, 404, p);
    }
});

test('password guessing is cut off', async () => {
    const tries = await Promise.all(Array.from({ length: 12 }, () => post('/api/login', { name: 'bob', password: 'nope' })));
    assert.equal(tries.filter(r => r.status === 401).length, 10);
    assert.equal((await post('/api/login', { name: 'bob', password: PASSWORD })).status, 429);
    assert.equal((await getState(alice)).status, 200);
});
