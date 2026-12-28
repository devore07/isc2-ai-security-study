const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', file));
const sw = read('sw.js').toString();
const saved = [...sw.match(/urlsToCache = \[([^\]]+)\]/)[1].matchAll(/'\.\/([^']+)'/g)].map(m => m[1]);

test('every file the page loads is saved for offline use', () => {
    const loads = [
        ...[...read('index.html').toString().matchAll(/<script src="([^"]+)"|<link rel="(?:stylesheet|manifest|preload)"[^>]* href="([^"]+)"/g)].map(m => m[1] || m[2]),
        ...[...read('css/styles.css').toString().matchAll(/url\(['"]?\.\.\/([^'")]+)/g)].map(m => m[1])
    ];
    assert.ok(loads.length > 10);
    assert.deepEqual(loads.filter(file => !saved.includes(file)), []);
});

test('the cache name matches the saved files, so devices get every change', () => {
    const hash = crypto.createHash('sha256');
    saved.forEach(file => hash.update(read(file)));
    assert.equal(sw.match(/CACHE_NAME = '([^']+)'/)[1], 'isc2-ai-security-' + hash.digest('hex').slice(0, 10));
});
