// Reading flag and highlights in the textbook.
// The flag is one deliberate "I stopped here" marker; it stays put until moved,
// unlike the automatic position in reading.js. Both are saved with your progress.

const Marks = (() => {
    const KEY = 'isc2-marks';
    let toolbar = null;

    function load() {
        const saved = readJson(KEY, {});
        return { flag: saved.flag || null, highlights: saved.highlights || {} };
    }
    function save(marks) {
        localStorage.setItem(KEY, JSON.stringify(marks));
        render();
    }

    const chapterOf = el => el.closest('.chapter').id.replace('chapter-', '');
    const isHeading = el => el.matches('h2, h3');

    function describe(el) {
        const chapter = chapterOf(el);
        const blocks = Reading.blocksOf(chapter);
        const block = blocks.indexOf(el);
        const heading = blocks.slice(0, block + 1).reverse().find(isHeading);
        return { chapter, block, text: Reading.textOf(el), topic: heading ? heading.textContent.trim() : '', t: Date.now() };
    }
    const idOf = mark => `${mark.chapter}:${mark.block}:${mark.text.slice(0, 24)}`;
    const elementOf = mark => document.getElementById('chapter-' + mark.chapter) && Reading.findBlock(mark.chapter, mark);

    // A heading stands for everything under it, down to the next heading
    function sectionBlocks(el) {
        if (!isHeading(el)) return [el];
        const blocks = Reading.blocksOf(chapterOf(el));
        const start = blocks.indexOf(el);
        const next = blocks.findIndex((b, i) => i > start && (b.matches('h1, h2') || (el.matches('h3') && b.matches('h3'))));
        return blocks.slice(start, next < 0 ? undefined : next).filter(b => !b.matches('.knowledge-check'));
    }
    const isHighlighted = el => sectionBlocks(el).every(b => b.classList.contains('highlighted'));

    function toggleHighlight(el) {
        const marks = load();
        const remove = isHighlighted(el);
        const targets = new Set(sectionBlocks(el));
        // Look saved ones up by element, since an edited chapter shifts their numbers
        Object.entries(marks.highlights).forEach(([id, mark]) => { if (targets.has(elementOf(mark))) delete marks.highlights[id]; });
        if (!remove) targets.forEach(b => { const mark = describe(b); marks.highlights[idOf(mark)] = mark; });
        save(marks);
    }

    function toggleFlag(el) {
        const marks = load();
        marks.flag = el.classList.contains('reading-flag') ? null : describe(el);
        save(marks);
    }

    function goTo(mark) {
        showSection('textbook');
        showChapter(mark.chapter, { scroll: false });
        Reading.scrollToPosition(mark.chapter, { ...mark, into: -0.2 });
    }

    // ---- Toolbar on the paragraph you tap ----

    function closeToolbar() {
        toolbar?.remove();
        toolbar = null;
        document.querySelector('.mark-target')?.classList.remove('mark-target');
    }

    function openToolbar(el) {
        closeToolbar();
        el.classList.add('mark-target');
        const whole = isHeading(el) ? ' section' : '';
        toolbar = document.createElement('div');
        toolbar.className = 'mark-toolbar';
        toolbar.setAttribute('role', 'group');
        toolbar.setAttribute('aria-label', 'Mark this passage');
        toolbar.innerHTML = `
            <button type="button" data-act="flag">${el.classList.contains('reading-flag') ? 'Remove flag' : 'Flag my place'}</button>
            <button type="button" data-act="highlight">${isHighlighted(el) ? 'Remove highlight' : 'Highlight' + whole}</button>`;
        toolbar.addEventListener('click', e => {
            const act = e.target.dataset.act;
            if (!act) return;
            closeToolbar();
            if (act === 'flag') toggleFlag(el); else toggleHighlight(el);
        });
        document.body.appendChild(toolbar);
        const rect = el.getBoundingClientRect();
        const below = Math.max(rect.bottom, 70) + 8;
        const fits = below + toolbar.offsetHeight < window.innerHeight - 70;
        toolbar.style.top = window.scrollY + (fits ? below : Math.max(rect.top - toolbar.offsetHeight - 8, 70)) + 'px';
        toolbar.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - toolbar.offsetWidth - 8)) + 'px';
    }

    function onTextClick(e) {
        if (e.target.closest('a, button, summary, .knowledge-check, .chapter-toc')) return closeToolbar();
        if (!String(window.getSelection()).trim() && e.target.closest('.chapter')) {
            const blocks = Reading.blocksOf(chapterOf(e.target));
            let el = e.target;
            while (el && !el.matches('.chapter') && !blocks.includes(el)) el = el.parentElement;
            if (el && !el.matches('.chapter, h1') && !el.classList.contains('mark-target')) return openToolbar(el);
        }
        closeToolbar();
    }

    function flagHere() {
        const el = Reading.topBlock();
        if (!el) return;
        closeToolbar();
        if (!el.classList.contains('reading-flag')) toggleFlag(el);
        const button = document.getElementById('flag-here');
        button.textContent = 'Place flagged';
        setTimeout(() => { button.textContent = 'Flag my place'; }, 1500);
    }

    // ---- Showing marks ----

    function render() {
        const { flag, highlights } = load();
        document.querySelectorAll('#textbook .highlighted').forEach(el => el.classList.remove('highlighted'));
        document.querySelectorAll('#textbook .reading-flag').forEach(el => el.classList.remove('reading-flag'));
        const list = Object.values(highlights);
        list.forEach(mark => elementOf(mark)?.classList.add('highlighted'));
        if (flag) elementOf(flag)?.classList.add('reading-flag');

        const card = document.getElementById('flag-card');
        card.hidden = !flag;
        if (flag) {
            card.innerHTML = `
                <div class="continue-text">
                    <span class="continue-label">Your reading flag</span>
                    <strong>${escapeHtml(flag.topic || CHAPTER_NAMES[flag.chapter] || flag.chapter)}</strong>
                    <span class="continue-topic">${escapeHtml(CHAPTER_NAMES[flag.chapter] || flag.chapter)} &middot; &ldquo;${escapeHtml(flag.text)}&hellip;&rdquo;</span>
                </div>
                <button type="button" class="start-exam-btn">Go to flag</button>`;
            card.querySelector('button').addEventListener('click', () => goTo(flag));
        }

        const box = document.getElementById('marks-list');
        list.sort((a, b) => CHAPTER_ORDER.indexOf(a.chapter) - CHAPTER_ORDER.indexOf(b.chapter) || a.block - b.block);
        box.hidden = !flag && !list.length;
        const groups = list.filter((m, i) => !(i && list[i - 1].chapter === m.chapter && list[i - 1].block === m.block - 1));
        const items = [...(flag ? [{ ...flag, isFlag: true }] : []), ...groups];
        box.querySelector('summary').textContent = `Flag and highlights (${items.length})`;
        box.querySelector('ul').innerHTML = items.map((m, i) => `
            <li><button type="button" class="topic-link" data-mark="${i}"><strong>${m.isFlag ? 'Flag' : escapeHtml(CHAPTER_NAMES[m.chapter] || m.chapter)}</strong> ${escapeHtml(m.text)}</button></li>`).join('');
        box.querySelectorAll('[data-mark]').forEach(b => b.addEventListener('click', () => goTo(items[b.dataset.mark])));
    }

    function setup() {
        document.getElementById('textbook-content').addEventListener('click', onTextClick);
        document.getElementById('flag-here').addEventListener('click', flagHere);
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeToolbar();
            if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey
                && !e.target.matches?.('input, textarea, select') && document.querySelector('#textbook.active')) flagHere();
        });
    }

    return { setup, render, closeToolbar };
})();
