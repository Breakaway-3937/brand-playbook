// After a deploy: the live site must serve the page and its files, with the
// security headers on. Retries for ~30 s while Cloudflare rolls the version out.
// usage: node scripts/smoke.mjs https://brand.bh-stack.com
const base = (process.argv[2] || process.env.SITE_URL || '').replace(/\/$/, '');
if (!base) { console.error('usage: node scripts/smoke.mjs <site url>'); process.exit(2); }

const checks = [
  { path: '/', type: 'text/html', body: 'Brand Playbook', csp: true, stamped: true },
  { path: '/css/main.css', type: 'text/css', body: '.section-head' },
  { path: '/js/main.js', type: 'javascript', body: 'render()' },
  { path: '/css/fonts.css', type: 'text/css', body: '@font-face' },
  { path: '/assets/fonts/chakra-petch-700-latin.woff2', type: 'font/woff2' },
  { path: '/assets/img/logo-badge.png', type: 'image/png' },
  { path: '/breakaway.css', type: 'text/css', body: '--bw-red' },
  { path: '/breakaway.md', type: 'text/markdown', body: '# Breakaway 3937' },
  { path: '/_headers', status: 404 },
  { path: '/wrangler.jsonc', status: 404 }
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function run(c) {
  const res = await fetch(base + c.path, { redirect: 'follow', headers: { 'cache-control': 'no-cache' } });
  const want = c.status ?? 200;
  if (res.status !== want) return `${c.path}: HTTP ${res.status}, expected ${want}`;
  if (want !== 200) return null;
  const type = res.headers.get('content-type') || '';
  if (c.type && !type.includes(c.type)) return `${c.path}: content-type "${type}", expected ${c.type}`;
  if (c.csp && !(res.headers.get('content-security-policy') || '').includes("script-src 'self'")) return `${c.path}: Content-Security-Policy header missing`;
  const text = (c.body || c.stamped) ? await res.text() : '';
  if (c.body && !text.includes(c.body)) return `${c.path}: body does not contain "${c.body}"`;
  if (c.stamped && !/css\/main\.css\?v=[0-9a-f]{10}/.test(text)) return `${c.path}: stylesheet link is not version-stamped`;
  return null;
}

let failures = [];
for (let attempt = 1; attempt <= 6; attempt++) {
  failures = (await Promise.all(checks.map(c => run(c).catch(e => `${c.path}: ${e.message}`)))).filter(Boolean);
  if (!failures.length) break;
  if (attempt < 6) await sleep(5000);
}
if (failures.length) {
  for (const f of failures) console.error(`::error::${f}`);
  process.exit(1);
}
console.log(`smoke ok: ${checks.length} checks against ${base}`);
