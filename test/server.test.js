// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PORT = 18473;
const URL_BASE = `http://127.0.0.1:${PORT}`;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'study-hub-'));
let child;

async function start() {
    child = spawn(process.execPath, [path.join(__dirname, '../server/server.js')],
        { env: { ...process.env, PORT, HOST: '127.0.0.1', DATA_DIR: dataDir }, stdio: ['ignore', 'pipe', 'inherit'] });
    await new Promise((resolve, reject) => { child.stdout.once('data', resolve); child.once('exit', reject); });
}
const stop = () => new Promise(resolve => { child.once('exit', resolve); child.kill('SIGTERM'); });
const put = (key, body, type = 'application/json') =>
    fetch(`${URL_BASE}/api/state/${key}`, { method: 'PUT', headers: { 'Content-Type': type }, body: JSON.stringify(body) });

test.before(start);
test.after(async () => { await stop(); fs.rmSync(dataDir, { recursive: true }); });

test('saves, rejects stale writes, and survives a restart', async () => {
    let res = await put('isc2-reading', { baseRev: 0, value: 'one' });
    assert.deepEqual(await res.json(), { rev: 1 });
    res = await put('isc2-reading', { baseRev: 0, value: 'stale' });
    assert.equal(res.status, 409);
    assert.deepEqual(await res.json(), { rev: 1, value: 'one' });
    await stop();
    await start();
    const { keys } = await (await fetch(`${URL_BASE}/api/state`)).json();
    assert.deepEqual(keys['isc2-reading'], { rev: 1, value: 'one' });
});

test('refuses unknown keys, other content types and bad bodies', async () => {
    assert.equal((await put('__proto__', { baseRev: 0, value: 'x' })).status, 404);
    assert.equal((await put('isc2-exam-date', { baseRev: 0, value: 'x' }, 'text/plain')).status, 415);
    assert.equal((await put('isc2-exam-date', { value: 'x' })).status, 400);
    assert.equal((await put('isc2-exam-date', { baseRev: 0, value: 'x'.repeat(11 * 1024 * 1024) })).status, 413);
});

test('serves the site and nothing else', async () => {
    assert.equal((await fetch(URL_BASE + '/')).status, 200);
    assert.equal((await fetch(URL_BASE + '/js/app.js')).headers.get('content-type'), 'text/javascript; charset=utf-8');
    for (const p of ['/server/server.js', '/data/state.json', '/js/%2e%2e/README.md', '/.git/config']) {
        assert.equal((await fetch(URL_BASE + p)).status, 404, p);
    }
});
