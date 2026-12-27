const fs = require('fs');

// A missing file is empty; an unreadable one stops the server rather than being overwritten
function readJson(file, fallback) {
    let text;
    try { text = fs.readFileSync(file, 'utf8'); }
    catch (e) { if (e.code === 'ENOENT') return fallback; throw e; }
    try { return JSON.parse(text); }
    catch (e) { throw new Error(`${file} is not valid JSON. Restore it from a backup.`); }
}

// Write to a temporary file and rename, so a crash can't leave half a file
function writeJson(file, value) {
    const tmp = file + '.tmp';
    const fd = fs.openSync(tmp, 'w', 0o600);
    try {
        fs.writeFileSync(fd, JSON.stringify(value));
        fs.fsyncSync(fd);
    } finally { fs.closeSync(fd); }
    fs.renameSync(tmp, file);
}

module.exports = { readJson, writeJson };
