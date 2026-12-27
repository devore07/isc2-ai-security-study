// Self-hosted server for the study hub: serves the static site and stores one
// person's progress in a JSON file. No dependencies beyond Node itself.
//
//   GET /api/state        -> { keys: { name: { rev, value } } }
//   PUT /api/state/:name  <- { baseRev, value }   (value null = cleared)
//                         -> 200 { rev } or 409 { rev, value } if someone else wrote first
//   GET /healthz          -> ok

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '0.0.0.0';
const SITE_DIR = path.resolve(process.env.SITE_DIR || path.join(__dirname, '..'));
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, '..', 'data'));
const STATE_FILE = path.join(DATA_DIR, 'state.json');
const MAX_BODY = 10 * 1024 * 1024;

// Only these are ever served or stored
const SITE_PATHS = /^\/(index\.html|manifest\.json|sw\.js|(css|js|fonts|icons)\/[\w./-]+)$/;
const STATE_KEYS = new Set([
    'isc2-ai-security-progress', 'isc2-reading', 'isc2-exam-date',
    'isc2-quiz-in-progress', 'isc2-quiz-length', 'isc2-exam-in-progress',
    'flashcard-srs', 'flashcard-log', 'daily-goals-v2', 'daily-goals-custom'
]);
const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2'
};

// Refuse to start on an unreadable state file instead of overwriting it
function loadState() {
    let text;
    try { text = fs.readFileSync(STATE_FILE, 'utf8'); }
    catch (e) { if (e.code === 'ENOENT') return {}; throw e; }
    const keys = JSON.parse(text).keys;
    if (!keys || typeof keys !== 'object') throw new Error(`${STATE_FILE} is not a study hub state file`);
    return keys;
}

// Write to a temporary file and rename, so a crash can't leave half a file
function saveState(keys) {
    const tmp = STATE_FILE + '.tmp';
    const fd = fs.openSync(tmp, 'w', 0o600);
    try {
        fs.writeSync(fd, JSON.stringify({ keys }));
        fs.fsyncSync(fd);
    } finally { fs.closeSync(fd); }
    fs.renameSync(tmp, STATE_FILE);
}

fs.mkdirSync(DATA_DIR, { recursive: true });
let state = loadState();

function sendJson(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let size = 0;
        req.on('data', chunk => {
            size += chunk.length;
            if (size <= MAX_BODY) chunks.push(chunk); // past the limit, drain and discard
        });
        req.on('end', () => size > MAX_BODY
            ? reject(Object.assign(new Error('Too large'), { status: 413 }))
            : resolve(Buffer.concat(chunks).toString('utf8')));
        req.on('error', reject);
    });
}

async function putState(req, res, key) {
    if (!STATE_KEYS.has(key)) return sendJson(res, 404, { error: 'Unknown key' });
    // Requiring JSON makes browsers block writes sent from other websites
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
        return sendJson(res, 415, { error: 'Send application/json' });
    }
    let body;
    try { body = JSON.parse(await readBody(req)); }
    catch (e) { return sendJson(res, e.status || 400, { error: e.status ? e.message : 'Invalid JSON' }); }
    if (!body || !Number.isInteger(body.baseRev) || !(body.value === null || typeof body.value === 'string')) {
        return sendJson(res, 400, { error: 'Expected { baseRev, value }' });
    }
    const current = state[key] || { rev: 0, value: null };
    if (body.baseRev !== current.rev) return sendJson(res, 409, current);
    const next = { ...state, [key]: { rev: current.rev + 1, value: body.value } };
    saveState(next);
    state = next;
    sendJson(res, 200, { rev: current.rev + 1 });
}

function serveFile(req, res, urlPath) {
    const name = urlPath === '/' ? '/index.html' : urlPath;
    if (!SITE_PATHS.test(name) || name.includes('..')) return sendJson(res, 404, { error: 'Not found' });
    const file = path.join(SITE_DIR, name);
    fs.stat(file, (err, stat) => {
        if (err || !stat.isFile()) return sendJson(res, 404, { error: 'Not found' });
        const headers = {
            'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream',
            'Cache-Control': 'no-cache',
            'Last-Modified': stat.mtime.toUTCString()
        };
        const since = Date.parse(req.headers['if-modified-since'] || '');
        if (since >= Math.floor(stat.mtimeMs / 1000) * 1000) {
            res.writeHead(304, headers);
            return res.end();
        }
        res.writeHead(200, { ...headers, 'Content-Length': stat.size });
        if (req.method === 'HEAD') return res.end();
        fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
    });
}

const server = http.createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    // The upstream pages use inline handlers and styles, so those stay allowed
    res.setHeader('Content-Security-Policy',
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
    try {
        const urlPath = req.url.split('?')[0];
        const read = req.method === 'GET' || req.method === 'HEAD';
        if (urlPath === '/healthz' && read) { res.writeHead(200); return res.end('ok'); }
        if (urlPath === '/api/state' && read) return sendJson(res, 200, { keys: state });
        if (urlPath.startsWith('/api/state/') && req.method === 'PUT') {
            return await putState(req, res, urlPath.slice('/api/state/'.length));
        }
        if (!read) return sendJson(res, 405, { error: 'Method not allowed' });
        serveFile(req, res, urlPath);
    } catch (e) {
        console.error(e);
        if (!res.headersSent) sendJson(res, 500, { error: 'Server error' });
        else res.destroy();
    }
});

server.listen(PORT, HOST, () => console.log(`Study hub on http://${HOST}:${server.address().port}, data in ${DATA_DIR}`));
['SIGTERM', 'SIGINT'].forEach(signal => process.on(signal, () => {
    server.close(() => process.exit(0));
    server.closeAllConnections();
}));
