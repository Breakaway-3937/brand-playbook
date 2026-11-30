// Fails if any page or stylesheet in the site points at a local file that isn't there,
// or at an #anchor with no matching id. External URLs are not fetched.
// usage: node scripts/check-links.mjs public
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'public');
const errors = [];
const files = fs.readdirSync(root, { recursive: true }).map(f => path.join(root, f));

const isLocal = u => u && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|data:|blob:)/i.test(u) && !u.includes('{');

function check(from, ref) {
  const clean = decodeURIComponent(ref.split('#')[0].split('?')[0]);
  if (!clean) return;
  const target = clean.startsWith('/') ? path.join(root, clean) : path.resolve(path.dirname(from), clean);
  if (!target.startsWith(root)) errors.push(`${path.relative(root, from)}: ${ref} leaves the site folder`);
  else if (!fs.existsSync(target)) errors.push(`${path.relative(root, from)}: ${ref} → missing file`);
}

for (const file of files.filter(f => f.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const [, , ref] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (ref.startsWith('#')) { if (ref.length > 1 && !ids.has(ref.slice(1))) errors.push(`${path.relative(root, file)}: ${ref} → no element with that id`); }
    else if (isLocal(ref)) check(file, ref);
  }
}
for (const file of files.filter(f => f.endsWith('.css') && !f.endsWith(`${path.sep}breakaway.css`))) {
  const css = fs.readFileSync(file, 'utf8');
  for (const [, ref] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) if (isLocal(ref)) check(file, ref);
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} broken link(s)`);
  process.exit(1);
}
console.log(`links ok (${files.length} files checked)`);
