// Stamp the page's stylesheet and script links with a content hash
// (css/main.css → css/main.css?v=1a2b3c4d) so a deploy is never mixed with a
// stale cached copy. Run by deploy.yml just before `wrangler deploy`; the
// committed index.html keeps plain links. Idempotent.
// usage: node scripts/stamp.mjs public
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve(process.argv[2] || 'public');
const page = path.join(root, 'index.html');
let html = fs.readFileSync(page, 'utf8');
const stamped = [];

html = html.replace(/(href|src)="((?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g, (_, attr, file) => {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex').slice(0, 10);
  stamped.push(`${file}?v=${hash}`);
  return `${attr}="${file}?v=${hash}"`;
});

if (!stamped.length) { console.error('stamp: no css/js links found in index.html'); process.exit(1); }
fs.writeFileSync(page, html);
console.log('stamped ' + stamped.join(', '));
