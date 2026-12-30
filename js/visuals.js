// Inline practice is ungraded. Keep the controls mounted while the drawing changes,
// and avoid paragraph/heading elements so the reader's saved block numbers stay stable.
(() => {
    const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
    const node = (label, state = '') => `<span class="ex-node ${state}">${label}</span>`;
    const active = yes => yes ? 'ex-on' : '';
    const row = (...cells) => `<div class="ex-row">${cells.join('')}</div>`;
    const bar = (percent, state = '') => `<span class="ex-bar ${state}" aria-hidden="true"><i style="width:${percent}%"></i></span>`;

    // All content comes from the lesson constants below or bounded numeric inputs.
    function exercise(id, controls, draw) {
        const fig = document.getElementById('visual-' + id);
        fig.insertAdjacentHTML('beforeend', `<div class="ex-body">
            <div class="ex-chart"></div>
            <div class="ex-actions">
                <div class="ex-controls">${controls}</div>
                <div class="ex-note" role="status" aria-atomic="true"></div>
            </div>
        </div>`);
        const chart = fig.querySelector('.ex-chart');
        const note = fig.querySelector('.ex-note');
        const update = value => {
            const [visual, explanation] = draw(value);
            chart.innerHTML = visual;
            note.innerHTML = explanation;
        };
        return { fig, update };
    }

    function choose(id, options, draw, initial = 0) {
        const { fig, update } = exercise(id,
            options.map(label => `<button type="button">${label}</button>`).join(''), draw);
        const buttons = fig.querySelectorAll('button');
        function select(index) {
            buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
            update(index);
        }
        buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
        select(initial);
    }

    function slider(id, label, min, max, step, value, format, draw) {
        const { fig, update } = exercise(id, `<label>${label} <b aria-hidden="true"></b>
            <input type="range" min="${min}" max="${max}" step="${step}" value="${value}">
        </label>`, draw);
        const input = fig.querySelector('input');
        function change() {
            const value = input.valueAsNumber;
            fig.querySelector('label b').textContent = format(value);
            input.setAttribute('aria-valuetext', format(value));
            update(value);
        }
        input.addEventListener('input', change);
        change();
    }

    // Domain 1
    const patterns = [
        repeat(24, n => `<rect x="${3 + n % 8 * 13}" y="${3 + Math.floor(n / 8) * 13}" width="11" height="11" rx="1"
            class="${[2, 3, 10, 11].includes(n) ? 'dg-dot-safe' : 'dg-box'}"/>`),
        repeat(4, n => `<circle cx="${10 + n * 30}" cy="22" r="7" class="dg-safe"/>`) +
            repeat(3, n => `<path d="M${17 + n * 30} 22h15" class="dg-line" marker-end="url(#dg-arrow)"/>`),
        repeat(4, n => `<path d="M95 36L${10 + n * 29} 8" class="dg-line-safe"/>
            <circle cx="${10 + n * 29}" cy="8" r="5" class="dg-box"/>`) +
            '<circle cx="95" cy="36" r="6" class="dg-dot-safe"/>'
    ];
    choose('networks', ['A', 'B', 'C'], i => [
        ['Local filter', 'State passed forward', 'Links to earlier tokens'].map((label, j) =>
            `<div class="ex-pattern ${active(i === j)}"><b>${'ABC'[j]}</b>
                <svg aria-hidden="true" viewBox="0 0 110 44">${patterns[j]}</svg>${label}</div>`).join(''),
        [
            '<b>A is a CNN.</b> A filter slides across nearby pixels. Look for the pattern where one token can use information from several others directly.',
            '<b>B is an RNN.</b> Each step passes a hidden state to the next. Which drawing has direct links to multiple positions?',
            '<b>C is the transformer.</b> Self-attention lets a token draw on several earlier tokens directly. The lines show possible connections. Their strengths can vary.'
        ][i] || 'Look at how many earlier positions can feed one token directly.'
    ], -1);

    choose('tuning', ['Few-shot', 'RAG', 'LoRA', 'Full tuning'], i => [
        row(node('Prompt'), node(['Examples', 'Retrieved text', 'Task only', 'Task only'][i], active(i < 2))) +
        row(node('Adapter'), node(i === 2 ? 'Trained' : 'None', active(i === 2))) +
        row(node('Base weights'), node(i === 3 ? 'Trained' : 'Frozen', active(i === 3))),
        [
            '<b>Give examples.</b> The model sees sample replies in this request. No weights change.',
            '<b>Retrieve examples.</b> The system adds relevant documents to the prompt. Updating the index can change replies without training the model.',
            '<b>Train an adapter.</b> LoRA learns a small set of parameters alongside a frozen base. The adapter can be saved and reused.',
            '<b>Update the base.</b> Full fine-tuning trains the base weights themselves. The resulting model carries the change.'
        ][i]
    ]);

    choose('drift', ['A', 'B', 'C'], i => [
        [['Mobile share of orders', 20, 60], ['Fraud for one fixed pattern', 2, 9], ['Flags on identical test cases', 8, 22]]
            .map(([label, before, after], j) => `<div class="ex-strip ${active(i === j)}">
                <b>${'ABC'[j]} · ${label}</b>
                <div>Before ${bar(before)} ${before}%</div><div>After ${bar(after, 'ex-green')} ${after}%</div>
            </div>`).join(''),
        [
            '<b>A shows data drift.</b> The mix of inputs changed. This alone tells us nothing about the fraud rate for a particular type of order.',
            '<b>B shows concept drift.</b> With the same mix of orders, a pattern that used to be low risk now indicates fraud more often.',
            '<b>C suggests behavioral drift.</b> After an update the detector flags more of the same test cases. We need actual outcomes to judge accuracy.'
        ][i] || 'Separate the inputs, the confirmed outcomes and the predictions. Only one row measures a change in what a pattern means.'
    ], -1);

    // Domain 2
    choose('rmf', ['Inventory', 'Identify harm', 'Count misses', 'Change rule'], i => [
        `<div class="ex-frame ${active(i === 0)}">
            <b>GOVERN · Maintain the inventory</b>
            ${node('MAP · Who could a delay harm?', active(i === 1))}
            <span aria-hidden="true">↓</span>
            ${row(node('MEASURE<br>Count misses', active(i === 2)), '→', node('MANAGE<br>Change rule', active(i === 3)))}
            <span>← Retest after the change</span>
        </div>`,
        [
            '<b>GOVERN</b> covers inventory and accountability throughout the work. This loop shows one possible order for the other functions.',
            '<b>MAP</b> identifies the people affected, including claimants who might miss urgent treatment.',
            '<b>MEASURE</b> compares the team’s urgent labels with the model’s choices and tracks missed cases.',
            '<b>MANAGE</b> changes the escalation rule to reduce risk. Return to MEASURE to check the new result.'
        ][i]
    ]);

    choose('fairness', ['Approval rate', 'True positive rate', 'False positive rate', 'Precision'], i => {
        const groups = [['A', 10, 8, 2], ['B', 5, 4, 3]];
        const chart = groups.map(([name, qualified, tp, fp]) => {
            const selected = [20, qualified, 20 - qualified, tp + fp][i];
            const numerator = [tp + fp, tp, fp, tp][i];
            const dots = repeat(20, n => {
                const eligible = n < qualified;
                const approved = eligible ? n < tp : n < qualified + fp;
                const counted = [true, eligible, !eligible, approved][i];
                const hit = i === 3 ? eligible : approved;
                return `<i class="${counted ? (hit ? 'ex-hit' : 'ex-miss') : 'ex-skip'}"></i>`;
            });
            return `<div class="ex-cohort"><b>Group ${name}</b><b>${numerator}/${selected} · ${Math.round(numerator / selected * 100)}%</b>
                <span class="ex-dots" aria-hidden="true">${dots}</span>
                <span>Approved ${tp} of ${qualified} qualified and ${fp} of ${20 - qualified} unqualified.</span></div>`;
        }).join('');
        return [chart + '<div class="ex-key">Filled = numerator · All circles = denominator<br>Dashes are excluded.</div>', [
            '<b>Demographic parity fails.</b> Count all applicants. The approval rates are 50% and 35%.',
            '<b>Equal opportunity holds.</b> Both groups approve 80% of qualified applicants. Check the false positive rate for equalized odds.',
            '<b>Equalized odds holds.</b> Both groups approve 20% of unqualified applicants and 80% of qualified applicants.',
            '<b>Predictive parity fails.</b> Among approved applicants, 80% in A and about 57% in B are qualified. The groups have different underlying qualification rates.'
        ][i]];
    });

    const euros = amount => '€' + amount.toLocaleString('en-US');
    slider('risk', 'Errors caught', 0, 100, 1, 75, n => n + '%', rate => {
        const missed = 200 * (100 - rate);
        const loss = missed * 15;
        const within = loss <= 100000;
        return [`<div class="ex-amount">${euros(loss)}</div>Remaining annual loss
            <div class="ex-limit">${bar(100 - rate, within ? 'ex-green' : 'ex-red')}</div>
            <div class="ex-key">Limit €100,000 · Starting loss €300,000</div>`,
            `<b>${within ? 'Within' : 'Above'} the limit.</b> ${missed.toLocaleString('en-US')} missed errors × €15.
            ${within ? 'The authorized owner must still consider review costs and document acceptance.' : 'Reduce the risk further or escalate it to the authorized owner.'}`];
    });

    // Domain 3
    choose('lineage', ['Original', 'Delete ticket', 'Trace copies'], i => [
        `<div class="ex-flow">
            ${node(i ? 'Ticket 42 · deleted' : 'Ticket 42 · support form', i ? 'ex-stop' : 'ex-on')}
            <div class="ex-fork" aria-hidden="true"></div>
            ${row(...['Vector index', 'Backup', 'Training set'].map(s => node(s, active(i === 2))))}
            <div class="ex-branch">↓ ${node('Model v3', active(i === 2))}</div>
            <div class="ex-key">Handoff · Data team to ML team at 09:10</div>
        </div>`,
        [
            '<b>Provenance</b> tells us the ticket came from a support form. The handoff log is part of the chain of custody. Try deleting the ticket.',
            '<b>The source row is gone.</b> Copies, indexed text and learned information may remain. Follow the links before treating the deletion as complete.',
            '<b>Lineage</b> identifies the index, backup, training set and model to review. Address copies under the applicable retention rules and assess whether retraining or verified unlearning is needed.'
        ][i]
    ]);

    // Integer tenths prevent a rounding error right at the budget boundary.
    const epsilon = tenths => (tenths / 10).toFixed(1);
    slider('privacy', 'Fourth release', 1, 5, 1, 2, n => 'ε = ' + epsilon(n), n => [
        `<b>Budget · ε = 1.0</b>
        <div class="ex-budget" aria-hidden="true">${repeat(10, j => `<i class="${j < 9 ? 'used' : ''}"></i>`)}</div>
        0.9 used · 0.1 available
        <div class="ex-budget" aria-hidden="true">${repeat(n, () => `<i class="${n === 1 ? 'fits' : 'excess'}"></i>`)}</div>
        Proposed total · ε = ${epsilon(9 + n)}`,
        n === 1 ? '<b>Fits exactly.</b> This would use the remaining 0.1. Under this accounting no budget would remain for another fresh release.'
            : `<b>Over budget by ${epsilon(n - 1)}.</b> Decline the request or reduce ε. For the same query and mechanism, smaller ε gives stronger privacy, typically with more noise.`
    ]);

    function matrix(label, headers, rows, selected, column = false) {
        return `<div class="ex-matrix" role="table" aria-label="${label}">
            ${[headers, ...rows].map((cells, r) => `<div role="row">
                ${cells.map((cell, c) => `<span role="${!r ? 'columnheader' : !c ? 'rowheader' : 'cell'}"
                    class="${active(selected >= 0 && r === selected + 1 && (!column || c === cells.length - 1))}">${cell}</span>`).join('')}
            </div>`).join('')}
        </div>`;
    }

    choose('release', ['v2', 'v3', 'v4'], i => [
        matrix('Model release checks', ['Build', 'Signature', 'Registry', 'Safety'], [
            ['v2', 'Valid', 'Retired', 'Pass'], ['v3', 'Valid', 'Approved', 'Pass'], ['v4', 'Valid', 'Pending', 'Fail']
        ], i),
        [
            '<b>Block v2.</b> Its signature still verifies, but the registry has retired this version. Check current approval at load time.',
            '<b>Release v3.</b> It passes all three checks. A trusted signature verifies origin and integrity. The other checks establish approval and test results.',
            '<b>Block v4.</b> The newest build failed safety testing and has no approval. A valid signature cannot establish safe behavior.'
        ][i] || 'Compare all three columns before choosing a version.'
    ], -1);

    // Domain 4
    choose('retrieval', ['Tenant A', 'Tenant B', 'Both tenants'], i => {
        const chunks = [['B7', 98], ['A2', 91], ['A8', 84]];
        const allowed = id => i === 2 || id[0] === 'AB'[i];
        const matches = chunks.filter(([id]) => allowed(id)).slice(0, 2);
        return [`<b>Shared index · similarity</b>${chunks.map(([id, score]) =>
            `<div class="ex-match">${id}${bar(score, allowed(id) ? 'ex-green' : '')}0.${score}
                <span>${allowed(id) ? 'Eligible' : 'Blocked'}</span></div>`).join('')}
            <div class="ex-key">Sent to the model</div>${row(...matches.map(([id]) => node(id, 'ex-on')))}`,
            [
                '<b>A2 and A8.</b> B7 has the highest score, but belongs to another tenant. Enforce permissions inside the retrieval query before selecting the top two.',
                '<b>B7 alone.</b> Two is the maximum. Leave the second slot empty when no other authorized match exists.',
                '<b>B7 and A2.</b> This caller has access to both tenants. All three documents qualify, so similarity determines the top two.'
            ][i]];
    });

    choose('gpu', ['I', 'II', 'III'], i => [
        `<div class="ex-key">GPU capacity · Time runs left to right →</div>
        ${['<span>A</span>', '<span>A</span><span>B</span>', '<span>A</span><span>B</span><span>A</span><span>B</span>']
            .map((tenants, j) => `<div class="ex-gpu ${active(i === j)}" role="img" aria-label="${['I. A alone', 'II. A and B divide capacity concurrently', 'III. A and B alternate in time'][j]}"><b>${['I','II','III'][j]}</b><div class="${j === 1 ? 'ex-partition' : ''}">${tenants}</div></div>`).join('')}`,
        [
            '<b>I is dedicated.</b> Tenant A has the whole device for the entire period. There is no second tenant.',
            '<b>II is hardware partitioning.</b> A and B use separate resources at the same time, as with NVIDIA MIG. Confidential computing is a separate protection for data in use.',
            '<b>III is time-slicing.</b> A and B take turns on the same device. Their work runs at different times.'
        ][i] || 'Each strip has the same duration. Look for both tenants at the same instant.'
    ], -1);

    choose('departure', ['Before', 'Disable owner', 'Finish cleanup'], i => [
        `<div class="ex-key">Access path · Before → After</div>${['New SSO login', 'App session', 'Agent identity', 'Provider key']
            .map((name, j) => {
                const open = i === 0 || (i === 1 && j > 0);
                const label = i === 0 ? 'Active' : open ? 'May persist' : ['Blocked', 'Revoked', 'Reassigned', 'Rotated'][j];
                return `<div class="ex-access"><span>${name}</span><i class="${open ? 'continues' : ''}" aria-hidden="true"></i><b>${label}</b></div>`;
            }).join('')}`,
        [
            'The employee owns an agent and a provider key, and has already signed in to an app. Disable the owner at the identity provider.',
            '<b>New federated sign-ins stop.</b> The existing session and independent credentials can survive. Check what each system actually revoked.',
            '<b>Close each access path.</b> Revoke the session, reassign or disable the agent, and revoke or rotate keys. Verify that the former owner no longer has access.'
        ][i]
    ]);

    // Domain 5
    choose('rejects', ['Usual range', 'Sudden drop'], i => {
        const rates = i ? [2, 2.1, 1.9, 0.1, 0.1, 0] : [2, 2.1, 1.9, 2.2, 1.9, 2];
        const points = rates.map((v, j) => [46 + j * 50, 151 - v * 46]);
        return [`<svg viewBox="0 0 320 185" role="img" aria-label="Hourly rejection percentages with the release after hour three: ${rates.join(', ')}.">
            <text x="12" y="19" class="dg-h">Hourly reject rate</text>
            <rect x="36" y="36" width="271" height="46" class="dg-safe"/>
            <text x="5" y="41">2.5%</text><text x="5" y="87">1.5%</text><text x="12" y="155">0%</text>
            <path d="M36 151h271" class="dg-line"/>
            <path d="M171 29v129" class="dg-line-threat"/>
            <text x="171" y="176" class="dg-mid dg-text-threat">Release</text>
            <polyline points="${points.join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>
            ${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" class="dg-dot"/>`).join('')}
        </svg>`, i ? '<b>Investigate the drop.</b> Rejections fell to zero. Compare the running guardrail with the approved configuration, then check the traffic mix and logging before changing thresholds.'
            : '<b>Within the 1.5–2.5% baseline.</b> About 20 requests per hour are rejected. What would it mean if that number suddenly fell to zero?'];
    }, 1);

    choose('trace', ['Denied', 'Accepted', 'Delivered'], i => [
        `<div class="ex-key">Request 81 · Event sequence</div>
        ${['Retrieval', 'Reply', 'Actor', 'Mail tool', 'Receipt'].map((label, j) =>
            `<div class="ex-log"><span>${label}</span>${node(['Document D7', '“Summary ready.”', 'Agent 3',
                i ? 'Send accepted' : 'Send denied', i === 2 ? 'Delivered' : 'None'][j], active(j === (i === 2 ? 4 : 3)))}</div>`).join('')}`,
        [
            '<b>Attempt only.</b> D7 identifies the retrieved source. The tool log records a rejected send under Agent 3, even though the reply looks ordinary.',
            '<b>Accepted for sending.</b> The mail service accepted the request. We still need separate evidence of delivery.',
            '<b>Delivery confirmed.</b> The receipt supplies the missing evidence. The assistant’s reply was identical in all three cases.'
        ][i]
    ]);

    choose('containment', ['End immediately', 'Block only', 'Block and capture'], i => [
        `<div class="ex-lanes">
            <div class="${active(i > 0)}"><b>Contain</b>Block tools<br>Revoke tokens<br>Stop queued jobs</div>
            <div class="${active(i === 2)}"><b>Preserve</b>Save context<br>Capture memory<br>Record tool calls</div>
        </div><div class="ex-fork ex-join" aria-hidden="true"></div>
        ${node(['Evidence at risk', 'Capture before ending', 'Ready to end session'][i] || 'End session?', i === 2 ? 'ex-on' : '')}`,
        [
            '<b>Two risks remain.</b> Ending a session can lose volatile evidence and leave valid tokens or queued actions elsewhere. Stop ongoing harm immediately.',
            '<b>Harm contained, evidence at risk.</b> Preserve context, memory and tool history where safe before ending the session.',
            '<b>Both tracks covered.</b> Block harm immediately and capture volatile evidence in parallel where safe. Then end the session and investigate preserved copies.'
        ][i] || 'Which approach prevents further actions while protecting the evidence needed to investigate?'
    ], -1);

    // Domain 6
    const components = ['Model', 'Prompt', 'Index', 'Guardrails', 'Config'];
    choose('rollback', components, i => {
        const rows = [['M3', 'M3', 'M3'], ['P4', 'P5', 'P4'], ['I7', 'I8', 'I8'], ['G2', 'G2', 'G2'], ['C1', 'C1', 'C1']];
        return [matrix('Release versions', ['Part', 'Approved', 'Failed', 'Restore'], rows.map((values, j) => [components[j], ...values]), i, true),
            i < 0 ? 'Compare the restore column with the approved bundle, one component at a time.'
                : rows[i][0] !== rows[i][2] ? '<b>Index mismatch.</b> I8 is still active. Restore I7 and verify the full bundle before resuming traffic.'
                    : `<b>${components[i]} matches.</b> Both versions use ${rows[i][0]}. Check another row for a change that survived the rollback.`];
    }, -1);

    choose('dependencies', ['Driver flaw', 'Data recall'], i => [
        `<svg viewBox="0 0 320 166" role="img" aria-label="GPU driver serves A and B. Training data serves B and C.">
            ${[0, 1].map(j => `<path d="M${80 + j*160} 46L${50 + j*110} 115 M${80 + j*160} 46L${160 + j*110} 115"
                class="${i === j ? 'dg-line-threat' : 'dg-line'}" marker-end="url(#dg-arrow${i === j ? '-threat' : ''})"/>
                <rect x="${8 + j*160}" y="7" width="144" height="39" rx="4" class="${i === j ? 'dg-threat' : 'dg-box'}"/>
                <text x="${80 + j*160}" y="31" class="dg-mid dg-t">${j ? 'Training data' : 'GPU driver'}</text>`).join('')}
            ${repeat(3, j => `<rect x="${5 + j*110}" y="116" width="90" height="41" rx="4" class="${j === i || j === i + 1 ? 'dg-threat' : 'dg-box'}"/>
                <text x="${50 + j*110}" y="141" class="dg-mid dg-t">Service ${'ABC'[j]}</text>`)}
        </svg>`, i ? '<b>Review B and C.</b> Both used the recalled training data. B is also connected to the driver. A shared component warrants review. It does not establish harm.'
            : '<b>Review A and B.</b> Both use this GPU driver. An AI bill of materials needs hardware and data dependencies alongside software.'
    ]);

    choose('regression', ['Violations', 'False blocks', 'Decision'], i => [
        `<div class="ex-trials"><span></span><b>Before</b><b>After</b>
            ${[[10, 2], [1, 8]].map((pair, j) => `<b>${j ? 'False blocks' : 'Policy failures'}</b>` +
                pair.map(count => `<div class="${active(i === j || i === 2)}">
                    <span class="ex-dots" aria-hidden="true">${repeat(50, k => `<i class="${k < count ? 'ex-error' : ''}"></i>`)}</span>
                    ${count}/50 · ${count * 2}%
                </div>`).join('')).join('')}
        </div>`, [
            '<b>80% relative reduction.</b> Violations fell from 20% to 4%. Two failures remain. Check the legitimate requests too.',
            '<b>More false blocks.</b> The filter rejected 16% of legitimate requests, up from 2%. The change also affected ordinary users.',
            '<b>Check both limits.</b> Compare the 4% residual failure rate and 16% false block rate with agreed criteria. Retest variants and ask the risk owner to evaluate what remains.'
        ][i]
    ]);
})();
