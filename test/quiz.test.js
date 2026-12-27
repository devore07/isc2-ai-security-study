// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const fn = read('js/app.js').match(/function weightedCounts[\s\S]*?\n}/)[0];
const info = read('js/data.js').match(/const DOMAIN_INFO = [\s\S]*?\n};/)[0];
const weightedCounts = vm.runInNewContext(`${info}\n${fn}\nweightedCounts`);

test('the mixed quiz splits its questions by exam weight', () => {
    const order = ['domain1', 'domain2', 'domain3', 'domain4', 'domain5', 'domain6'];
    const split = length => Array.from(weightedCounts(order, length));
    assert.deepStrictEqual(split(10), [1, 2, 2, 2, 2, 1]);
    assert.deepStrictEqual(split(20), [2, 3, 4, 4, 4, 3]);
    assert.deepStrictEqual(split(40), [4, 7, 8, 7, 7, 7]);
});
