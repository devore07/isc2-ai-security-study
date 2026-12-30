// Remembers where you are in each textbook chapter and takes you back there.
// A position is the paragraph at the top of the screen (not a pixel offset), so
// it still lands in the right place on another screen size.

const Reading = (() => {
    const KEY = 'isc2-reading';
    const TEXT_BLOCKS = 'h1, h2, h3, h4, p, li, tr';
    const BOXES = '.info-box, .tip-box, .warning-box, .key-points'; // count only when they hold bare text
    const BLOCKS = `${TEXT_BLOCKS}, ${BOXES}, .knowledge-check`;
    const blockCache = {};
    let pending = null;      // position seen but not written yet
    let saveTimer = null;
    let ignoreUntil = 0;     // scrolls the site makes itself are not reading
    let resumedAt = null;    // chapter just restored, until the reader scrolls

    function load() {
        const saved = readJson(KEY, {});
        return { last: saved.last || null, positions: saved.positions || {} };
    }

    const activeChapter = () => document.querySelector('#textbook.active .chapter.active')?.id.replace('chapter-', '');
    const topLine = () => (document.querySelector('.navbar')?.getBoundingClientRect().bottom || 0) + 16;

    // Leaves out the full names of acronyms, which were added later, so places saved before still match
    function textOf(el) {
        const copy = el.cloneNode(true);
        copy.querySelectorAll('.full-name').forEach(name => name.remove());
        return copy.textContent.trim().replace(/\s+/g, ' ').slice(0, 80);
    }

    function blocksOf(chapterId) {
        return blockCache[chapterId] ||= [...document.querySelectorAll(`#chapter-${chapterId} :is(${BLOCKS})`)]
            .filter(el => !el.closest('.chapter-toc') && !el.parentElement.closest('.knowledge-check')
                && !(el.matches(BOXES) && el.querySelector(TEXT_BLOCKS)));
    }

    // The paragraph at the top of the screen
    function topBlock() {
        const chapterId = activeChapter();
        if (!chapterId) return null;
        const line = topLine();
        return blocksOf(chapterId).find(el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > line; }) || null;
    }

    function capture() {
        const chapterId = activeChapter();
        if (!chapterId) return;
        const line = topLine();
        const blocks = blocksOf(chapterId);
        const index = blocks.indexOf(topBlock());
        if (index < 0) return;
        const rect = blocks[index].getBoundingClientRect();
        const area = document.getElementById('chapter-' + chapterId).getBoundingClientRect();
        const room = area.height - (window.innerHeight - line);
        const heading = blocks.slice(0, index + 1).reverse().find(el => el.matches('h2, h3'));
        pending = {
            chapterId,
            block: index,
            text: textOf(blocks[index]),
            into: Math.round((line - rect.top) / rect.height * 1000) / 1000, // negative: just above the block
            topic: heading ? heading.textContent.trim() : '',
            pct: room <= 0 ? 100 : Math.round(Math.min(1, Math.max(0, (line - area.top) / room)) * 100),
            t: Date.now()
        };
    }

    function flush() {
        clearTimeout(saveTimer);
        saveTimer = null;
        if (!pending) return;
        const { chapterId, ...position } = pending;
        pending = null;
        const saved = load();
        saved.positions[chapterId] = position;
        saved.last = { chapter: chapterId, t: position.t };
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* storage full */ }
        render();
    }

    function onScroll() {
        if (Date.now() < ignoreUntil || !activeChapter()) return;
        resumedAt = null;
        capture();
        if (!saveTimer) saveTimer = setTimeout(flush, 800);
    }

    // The site is about to scroll by itself
    function hold() { ignoreUntil = Date.now() + 250; }

    // Before switching section or chapter
    function leave() {
        flush();
        hold();
        resumedAt = null;
        Marks.closeToolbar();
        document.querySelectorAll('.reading-resume').forEach(el => el.remove());
    }

    function findBlock(chapterId, position) {
        const blocks = blocksOf(chapterId);
        const at = blocks[position.block];
        if (at && textOf(at) === position.text) return at;
        // The chapter was edited since: look for the paragraph, then its topic
        return blocks.find(el => textOf(el) === position.text)
            || blocks.find(el => el.matches('h2, h3') && el.textContent.trim() === position.topic)
            || null;
    }

    function scrollToPosition(chapterId, position) {
        const el = findBlock(chapterId, position);
        if (!el) return null;
        hold();
        const rect = el.getBoundingClientRect();
        window.scrollBy(0, rect.top + rect.height * position.into - topLine());
        return el;
    }

    // Go back to the saved place in a chapter. False if there is nowhere to go back to.
    function restore(chapterId) {
        const position = load().positions[chapterId];
        const finished = position?.pct >= 99 && getProgress().completedChapters.includes(chapterId);
        if (!position || position.pct < 1 || finished) return false;
        const el = scrollToPosition(chapterId, position);
        if (!el) return false;
        resumedAt = chapterId;
        showResumeNote(chapterId);
        // Web fonts can change the layout after the jump
        document.fonts?.ready.then(() => { if (resumedAt === chapterId && activeChapter() === chapterId) scrollToPosition(chapterId, position); });
        return true;
    }

    function showResumeNote(chapterId) {
        const note = document.createElement('div');
        note.className = 'reading-resume';
        note.setAttribute('role', 'status');
        note.innerHTML = '<span>Picked up where you left off</span><button type="button" class="link-btn">Go to chapter start</button>';
        note.querySelector('button').addEventListener('click', () => {
            note.remove();
            resumedAt = null;
            hold();
            document.getElementById('chapter-' + chapterId).scrollIntoView({ block: 'start' });
            capture();
            flush();
        });
        document.body.appendChild(note);
        setTimeout(() => note.remove(), 6000);
    }

    // Opening a chapter counts as being in it, even before any scrolling
    function opened(chapterId) {
        const saved = load();
        if (saved.last?.chapter === chapterId) return;
        saved.last = { chapter: chapterId, t: Date.now() };
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* storage full */ }
        render();
    }

    function lastChapter() {
        const id = load().last?.chapter;
        return id && document.getElementById('chapter-' + id) ? id : null;
    }

    // What to read next: the current chapter, or the next unread one if it's done
    function nextUp() {
        const done = getProgress().completedChapters;
        const last = lastChapter();
        if (last && !done.includes(last)) return last;
        const after = last ? CHAPTER_ORDER.slice(CHAPTER_ORDER.indexOf(last) + 1) : [];
        return [...after, ...CHAPTER_ORDER].find(id => !done.includes(id)) || null;
    }

    function render() {
        const { positions } = load();
        document.querySelectorAll('.chapter-link').forEach(link => {
            const pct = positions[link.dataset.chapter]?.pct || 0;
            let tag = link.querySelector('.chapter-pct');
            if (!pct || link.classList.contains('completed')) { tag?.remove(); return; }
            if (!tag) {
                tag = document.createElement('span');
                tag.className = 'chapter-pct';
                link.appendChild(tag);
            }
            tag.textContent = pct + '%';
        });

        const card = document.getElementById('continue-reading');
        const chapterId = nextUp();
        if (!card) return;
        card.hidden = !chapterId;
        if (!chapterId) return;
        const position = positions[chapterId];
        const started = position && position.pct > 0;
        const title = document.querySelector(`#chapter-${chapterId} > h1`)?.textContent.trim() || chapterId;
        card.innerHTML = `
            <div class="continue-text">
                <span class="continue-label">${started ? 'Continue reading' : 'Read next'}</span>
                <strong>${escapeHtml(title)}</strong>
                ${started ? `<span class="continue-topic">${position.topic ? escapeHtml(position.topic) + ' &middot; ' : ''}${position.pct}% through</span>` : ''}
            </div>
            <button type="button" class="start-exam-btn">${started ? 'Continue' : 'Start chapter'}</button>`;
        card.querySelector('button').addEventListener('click', () => {
            showSection('textbook');
            showChapter(chapterId);
        });
    }

    let offlineReady = false; // every file in sw.js is saved

    function renderStatus() {
        const el = document.getElementById('sync-status');
        if (!el) return;
        const status = Sync.status();
        el.textContent = {
            connecting: '',
            synced: `Signed in as ${Sync.userName()}. Progress is saved to your account.`,
            signedout: 'You are signed out. Progress is saved in this browser until you sign in.',
            offline: 'Server unreachable. Progress is saved in this browser and will sync when it is back.',
            local: 'Progress is saved in this browser only.'
        }[status];
        if (offlineReady && (status === 'synced' || status === 'local')) el.textContent += ' This device can open the site offline.';
        if (status !== 'synced' && status !== 'signedout') return;
        const action = document.createElement('button');
        action.type = 'button';
        action.className = 'link-btn';
        action.textContent = status === 'synced' ? 'Sign out' : 'Sign in';
        action.addEventListener('click', () => {
            flush();
            if (status === 'synced') Sync.signOut(); else location.href = 'login.html';
        });
        el.append(' ', action);
    }

    function setup() {
        history.scrollRestoration = 'manual';
        window.addEventListener('scroll', onScroll, { passive: true });
        ['pagehide', 'sync-reload'].forEach(name => window.addEventListener(name, flush, true));
        Sync.onStatus(renderStatus);
        navigator.serviceWorker?.ready.then(() => { offlineReady = true; renderStatus(); });
        renderStatus();
        render();
    }

    return { setup, restore, flush, hold, leave, blocksOf, textOf, findBlock, scrollToPosition, topBlock, opened, lastChapter, render };
})();

// Save the position before sync.js sends it off as the tab is hidden
document.addEventListener('visibilitychange', () => { if (document.hidden) Reading.flush(); }, true);
