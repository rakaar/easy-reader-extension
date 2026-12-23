const { execFileSync } = require('node:child_process');
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { Script } = require('node:vm');
const manifest = require('./manifest.json');

// This extension ships only the manifest and its statically declared scripts.
const files = new Set(['manifest.json']);
for (const entry of manifest.content_scripts) {
    for (const path of entry.js) {
        new Script(readFileSync(path, 'utf8'), { filename: path });
        files.add(path);
    }
}
console.log(`Checked ${files.size - 1} content scripts.`);

if (process.argv.includes('--zip')) {
    // Write a new archive so old files cannot survive a rebuild.
    const archive = execFileSync('zip', ['-X', '-q', '-', ...files]);
    const output = `dist/Easy-Paper-Reader-${manifest.version}.zip`;
    mkdirSync('dist', { recursive: true });
    writeFileSync(output, archive);
    console.log(output);
}
