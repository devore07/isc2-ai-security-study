// Keeps saved progress in step with a self-hosted server (see server/server.js).
// The app still reads and writes localStorage; this file notices the writes and
// copies them to the server, and brings down changes made on other devices.
// On a plain static host such as GitHub Pages there is no server to talk to, so
// it switches itself off and progress stays in the browser as before.

const Sync = (() => {
    const API = 'api/state';
    const META_KEY = 'isc2-sync-meta'; // { key: { rev, dirty } }
    const BASE_KEY = 'isc2-sync-base'; // last agreed value of the keys merged entry by entry
    const PROGRESS = 'isc2-ai-security-progress';
    const READING = 'isc2-reading';
    const MARKS = 'isc2-marks';
    const SRS = 'flashcard-srs';
    const USER_KEY = 'isc2-sync-user'; // id of the account this browser's copy belongs to
    const KEYS = [READING, MARKS, PROGRESS, SRS, 'flashcard-log', 'isc2-exam-date', 'isc2-quiz-in-progress',
        'isc2-quiz-length', 'isc2-exam-in-progress', 'daily-goals-v2', 'daily-goals-custom'];

    const rawSet = Storage.prototype.setItem;
    const rawRemove = Storage.prototype.removeItem;
    const listeners = [];
    let status = 'connecting'; // 'connecting' | 'synced' | 'offline' | 'signedout' | 'local'
    let userName = '';
    let leaving = false; // signing out: the app must not write anything back
    let pushTimer = null;
    let busy = Promise.resolve();

    const parse = (text, fallback = null) => {
        try { return JSON.parse(text) ?? fallback; } catch (e) { return fallback; }
    };
    const readMeta = () => parse(localStorage.getItem(META_KEY), {});
    const readBase = () => parse(localStorage.getItem(BASE_KEY), {});
    const quietSet = (key, value) => {
        try {
            if (value === null) rawRemove.call(localStorage, key);
            else rawSet.call(localStorage, key, value);
            return true;
        } catch (e) { return false; } // storage full
    };
    const setMeta = (key, entry) => quietSet(META_KEY, JSON.stringify({ ...readMeta(), [key]: entry }));

    function setAgreed(key, rev, value) {
        setMeta(key, { rev, dirty: localStorage.getItem(key) !== value });
        if (key === MARKS || key === SRS) {
            quietSet(BASE_KEY, JSON.stringify({ ...readBase(), [key]: parse(value, {}) }));
        }
    }

    function setStatus(next) {
        if (next === status) return;
        status = next;
        listeners.forEach(fn => fn(status));
    }

    // ---- Notice the app's own writes ----

    function markDirty(key) {
        if (status === 'local' || !KEYS.includes(key)) return;
        setMeta(key, { rev: readMeta()[key]?.rev || 0, dirty: true });
        clearTimeout(pushTimer);
        pushTimer = setTimeout(run, 1000);
    }
    Storage.prototype.setItem = function (key, value) {
        if (leaving && this === localStorage && KEYS.includes(key)) return;
        const changed = this === localStorage && this.getItem(key) !== String(value);
        rawSet.call(this, key, value);
        if (changed) markDirty(key);
    };
    Storage.prototype.removeItem = function (key) {
        const changed = this === localStorage && this.getItem(key) !== null;
        rawRemove.call(this, key);
        if (changed) markDirty(key);
    };

    // ---- Both sides changed ----

    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

    // Entry by entry: what this device changed since the last agreement wins
    function mergeEntries(mine, theirs, base) {
        const merged = { ...theirs };
        new Set([...Object.keys(mine), ...Object.keys(base)]).forEach(id => {
            if (same(mine[id], base[id])) return;
            if (id in mine) merged[id] = mine[id]; else delete merged[id];
        });
        return merged;
    }

    function mergeReading(mine, theirs) {
        const newest = (a, b) => (!a ? b : !b ? a : (a.t || 0) >= (b.t || 0) ? a : b);
        const positions = {};
        new Set([...Object.keys(mine.positions || {}), ...Object.keys(theirs.positions || {})]).forEach(id => {
            positions[id] = newest(mine.positions?.[id], theirs.positions?.[id]);
        });
        return { last: newest(mine.last, theirs.last), positions };
    }

    // The flag moves as one thing; highlights merge one by one
    function mergeMarks(mine, theirs, base) {
        return {
            flag: same(mine.flag, base.flag) ? theirs.flag : mine.flag,
            highlights: mergeEntries(mine.highlights || {}, theirs.highlights || {}, base.highlights || {})
        };
    }

    // Results and logs are only ever added to, so keep everything from both
    function mergeProgress(mine, theirs) {
        const merged = { ...theirs, ...mine };
        Object.keys(merged).forEach(field => {
            if (!Array.isArray(mine[field]) || !Array.isArray(theirs[field])) return;
            const seen = new Set();
            merged[field] = [...theirs[field], ...mine[field]].filter(item => {
                const id = JSON.stringify(item);
                return !seen.has(id) && seen.add(id);
            });
            if (merged[field].every(item => item?.timestamp)) {
                merged[field].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
            }
        });
        // One best result per exam, as saveExamResult keeps it
        const best = {};
        (merged.examResults || []).forEach(r => {
            if (!best[r.examNumber] || r.percentage > best[r.examNumber].percentage) best[r.examNumber] = r;
        });
        merged.examResults = Object.values(best);
        return merged;
    }

    function resolve(key, mine, theirs, everSynced) {
        const a = parse(mine), b = parse(theirs);
        if (a && b && typeof a === 'object' && typeof b === 'object') {
            if (key === PROGRESS) return JSON.stringify(mergeProgress(a, b));
            if (key === READING) return JSON.stringify(mergeReading(a, b));
            if (key === MARKS) return JSON.stringify(mergeMarks(a, b, readBase()[key] || {}));
            if (key === SRS) return JSON.stringify(mergeEntries(a, b, readBase()[key] || {}));
        }
        // Anything else is a single value. A browser joining for the first time
        // takes the server's; after that, the device you are using wins.
        if (!everSynced && theirs !== null) return theirs;
        return mine;
    }

    // ---- Talking to the server ----

    async function request(url, options = {}) {
        const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(4000), ...options });
        if (res.status === 401) throw Object.assign(new Error('Signed out'), { signedOut: true });
        return res;
    }

    // Drop this browser's copy, so it never leaks into someone else's account
    function forgetLocal() {
        [...KEYS, PROGRESS + '-damaged', META_KEY, BASE_KEY, USER_KEY].forEach(key => quietSet(key, null));
    }

    // Take in the server's copy of one key. Returns true if the local value changed.
    function receive(key, theirs) {
        const meta = readMeta()[key];
        const mine = localStorage.getItem(key);
        const dirty = meta ? meta.dirty || theirs.rev < meta.rev : mine !== null;
        if (meta && !dirty && theirs.rev === meta.rev) return false;
        const value = !dirty || mine === theirs.value ? theirs.value : resolve(key, mine, theirs.value, !!meta);
        if (value !== mine && !quietSet(key, value)) return false;
        setAgreed(key, theirs.rev, theirs.value);
        return value !== mine;
    }

    async function pull(options) {
        const res = await request(API, options);
        const isApi = (res.headers.get('content-type') || '').includes('json');
        if (res.status === 404 || (res.ok && !isApi)) { setStatus('local'); return false; }
        if (!res.ok) throw new Error('Server answered ' + res.status);
        const { user, keys } = await res.json();
        const owner = localStorage.getItem(USER_KEY);
        if (owner && owner !== user.id) forgetLocal();
        quietSet(USER_KEY, user.id);
        userName = user.name;
        return KEYS.map(key => receive(key, keys[key] || { rev: 0, value: null })).some(Boolean);
    }

    async function push() {
        for (const key of KEYS) {
            for (let attempt = 0; attempt < 5 && readMeta()[key]?.dirty; attempt++) {
                const value = localStorage.getItem(key);
                const body = JSON.stringify({ baseRev: readMeta()[key].rev, value });
                const res = await request(`${API}/${key}`, {
                    method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Study-User': localStorage.getItem(USER_KEY) || '' }, body,
                    keepalive: body.length < 20000 // lets a small save finish while the page closes
                });
                if (res.ok) setAgreed(key, (await res.json()).rev, value);
                else if (res.status === 409) receive(key, await res.json());
                else throw new Error('Server answered ' + res.status);
            }
        }
    }

    // One at a time, so two saves never race each other
    function run({ pullFirst = false } = {}) {
        clearTimeout(pushTimer);
        busy = busy.then(async () => {
            if (status === 'local') return false;
            try {
                const changed = pullFirst || status !== 'synced' ? await pull() : false;
                if (status === 'local') return changed;
                await push();
                setStatus('synced');
                return changed;
            } catch (e) {
                setStatus(e.signedOut ? 'signedout' : 'offline');
                return false;
            }
        });
        return busy;
    }

    const ready = (async () => {
        try {
            await pull({ signal: AbortSignal.timeout(2000) }); // the page waits for this
            if (status !== 'local') { setStatus('synced'); setTimeout(run, 0); }
        } catch (e) {
            if (e.signedOut) {
                location.replace('login.html');
                return new Promise(() => {}); // the page is on its way out
            }
            setStatus('offline');
        }
    })();

    setInterval(() => { if (status === 'offline' && !document.hidden) refresh(); }, 30000);
    window.addEventListener('online', refresh);
    document.addEventListener('visibilitychange', () => { if (document.hidden) run(); else refresh(); });
    window.addEventListener('pagehide', () => run());

    // Back on this tab: if another device moved things on, reload to show it,
    // unless a question or flashcard is in progress on screen.
    async function refresh() {
        if (await run({ pullFirst: true }) !== true) return;
        const section = document.querySelector('.section.active')?.id;
        if (['dashboard', 'textbook', 'glossary', 'analytics'].includes(section) && !document.querySelector('.modal input:focus')) {
            window.dispatchEvent(new Event('sync-reload'));
            location.reload();
        }
    }

    async function signOut() {
        await run();
        const unsaved = status !== 'synced' || KEYS.some(key => readMeta()[key]?.dirty);
        if (unsaved && !confirm('Some progress has not reached the server yet and will be lost from this browser. Sign out anyway?')) return;
        try {
            await fetch('api/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
        } catch (e) { alert('The server is not answering, so you are still signed in.'); return; }
        leaving = true;
        status = 'local'; // nothing more to send
        forgetLocal();
        location.replace('login.html');
    }

    return { ready, signOut, userName: () => userName, status: () => status, onStatus: fn => listeners.push(fn) };
})();
