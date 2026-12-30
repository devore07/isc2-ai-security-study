const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('all 18 exercises render under their objectives without changing saved reading blocks', () => {
    const positions = {};
    let topic;
    for (const [, heading, id] of read('index.html').matchAll(/<h2>(\d\.\d) |<figure class="diagram exercise" id="visual-([\w-]+)"/g)) {
        if (heading) topic = heading;
        else positions[id] = topic;
    }
    assert.deepEqual(positions, {
        networks: '1.1', tuning: '1.2', drift: '1.3', rmf: '2.1', fairness: '2.2', risk: '2.3',
        lineage: '3.1', privacy: '3.2', release: '3.6', retrieval: '4.1', gpu: '4.2', departure: '4.7',
        rejects: '5.1', trace: '5.2', containment: '5.5', rollback: '6.2', dependencies: '6.3', regression: '6.6'
    });

    // Exercise the actual handlers with just the controls and two output elements.
    const render = {};
    const control = () => ({
        setAttribute() {},
        addEventListener(event, fn) { this[event] = fn; }
    });
    const document = {
        getElementById(id) {
            const chart = {}, note = {}, input = control();
            const elements = { '.ex-chart': chart, '.ex-note': note, input, 'label b': {} };
            let buttons;
            render[id.slice(7)] = value => {
                if (buttons.length) buttons[value].click();
                else { input.valueAsNumber = value; input.input(); }
                return chart.innerHTML + note.innerHTML;
            };
            return {
                insertAdjacentHTML(_, html) {
                    buttons = [...html.matchAll(/<button /g)].map(control);
                    if (!buttons.length) input.valueAsNumber = Number(html.match(/value="(\d+)"/)[1]);
                },
                querySelector: key => elements[key],
                querySelectorAll: () => buttons
            };
        }
    };
    vm.runInNewContext(read('js/visuals.js'), { document });
    assert.deepEqual(Object.keys(render).sort(), Object.keys(positions).sort());
    for (const draw of Object.values(render)) {
        const html = draw(1);
        assert.doesNotMatch(html, /<(?:h[1-4]|p|li|tr)\b|undefined|NaN/);
    }
    assert.match(render.risk(66), /Above the limit/);
    assert.match(render.risk(67), /Within the limit/);
    assert.match(render.privacy(1), /Fits exactly/);
    assert.match(render.privacy(2), /Over budget by 0.1/);
    assert.match(render.fairness(3), /4\/7 · 57%/);
    assert.match(render.retrieval(1), /B7 alone/);
});
