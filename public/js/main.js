/* Breakaway 3937 — Brand Playbook interactions.
 *
 * One state object, one render() that writes it into the DOM. Markup hooks:
 *   data-text="key"         textContent = view[key]
 *   data-show="key"         hidden unless view[key]
 *   data-href="key"         href = view[key]
 *   data-set="k" data-value="v"   click sets state[k] = v (is-on when equal)
 *   data-red="k"            toggles one element of the red budget
 *   data-toggle="k"         toggles a boolean in state
 *   data-action="name"      calls actions[name]()
 *   data-copy="key"         copies copyText(key) to the clipboard
 *   data-field / data-range / data-preset / data-check   studio + checklist inputs
 *                           (data-check sits on a native checkbox)
 */
(() => {
  'use strict';

  // ---------------------------------------------------------------- brand data
  const RED = '#BA141A', EMBER = '#8E1519', CARBON = '#181416', WHITE = '#FFFFFF', N500 = '#6A6462', N600 = '#443F3D';

  const RECIPES = {
    match:   { note: 'Locked structure: eyebrow (event + match) → score → one-line result → tag + handle. Results are stated flat — no adjectives, no exclamation, the number does the talking.', kicker: 'FINAL · QUALS 41', hero: '142–98', headline: 'Next: Saturday, 11:20', tag: 'WIN', heroLabel: 'score' },
    sponsor: { note: 'Locked structure: THANK YOU eyebrow → sponsor name → one specific line naming what they made. Warmth is never withheld: full names, plain sentences, Rounded only.', kicker: 'THANK YOU', hero: 'Harding University', headline: 'Machined the four-bar that runs on this robot', tag: 'SPONSOR', heroLabel: 'name' },
    robot:   { note: 'Locked structure: subsystem eyebrow with a version → the measured number → one line of context. Say less than you know: the number is the post, the explanation is not.', kicker: 'INTAKE v4 · DAY 14', hero: '0.9 s', headline: 'Third intake. First one under a second.', tag: 'IN BUILD', heroLabel: 'stat' }
  };

  const CHECK_TOTAL = document.querySelectorAll('[data-check]').length;

  const NAV_IDS = ['how', 'principles', 'color', 'type', 'logo', 'partners', 'rounded', 'devices', 'studio', 'photos', 'captions', 'writing', 'social', 'access', 'canva', 'graphics', 'ui', 'data', 'dodont', 'tokens', 'owners', 'faq', 'check'];

  const CSS_TABS = ['Tokens', 'Base & type', 'Layout & grounds', 'Components', 'Utilities & print'];
  const CSS_GROUPS = [[1], [2, 3], [4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14]];
  const DOC_FALLBACK = name => name + ' could not be loaded — use the download link, or open the file directly.';

  const TREE = {
    headline: { tone: 'red',    eyebrow: 'One focal element · Lead', title: 'Trace · Lead', body: 'One focal element means the eye needs leading. 45° entry from the nearest corner, one bend to flat, hollow circle landing on the score itself. Stroke 6–8px on social, 5–6px on a slide.' },
    robot:    { tone: 'carbon', eyebrow: 'Engineering content · Lead or none', title: 'Rounded, or one Trace · Lead', body: 'Engineering content gets no special shape — a Rounded card holds the callout and the measured number carries it. Add a Lead only when one number or name is the whole point, with the circle on that number.' },
    list:     { tone: 'carbon', eyebrow: 'No single focus · Frame', title: 'Trace · Frame', body: 'Nothing here is single, so a Lead would point at nothing. Use Frame: the rail rides the top and far side of the block holding the items, touching both edges. Equal Rounded cards inside, one radius, consistent spacing.' },
    sponsor:  { tone: 'light',  eyebrow: 'Thank-you content · Frame or none', title: 'Rounded only, or Trace · Frame', body: 'Never a Lead on a thank-you — pointing at one sponsor logo ranks them. Rounded alone reads most sincere; a Frame around the whole sponsor row is the one legal Trace here.' },
    photo:    { tone: 'light',  eyebrow: 'Photo-led · no Trace', title: 'Rounded only', body: 'When a photo carries the frame, any Trace competes with it, in any mode. Radius 12px on the media, type panel over quiet areas only. In the studio this is Photo · full bleed with the Trace set to None.' },
    schedule: { tone: 'carbon', eyebrow: 'Repeating rows · Frame', title: 'Trace · Frame', body: 'A list of times is read, not looked at, and a Lead would mislead by singling out one row. Frame the whole panel: rail on its top and far side, hairline dividers inside, mono figures right-aligned, red on nothing but the next match.' },
    award:    { tone: 'red',    eyebrow: 'One thing happened · Lead', title: 'Trace · Lead', body: 'An award is a single focal fact, so it behaves like a score: name it at Display XL, one line of context under it, circle landing on the award name. Resist a badge, a laurel, or a starburst — shapes we do not own.' },
    merch:    { tone: 'carbon',  eyebrow: 'Printed on an object · no Trace', title: 'Rounded only — and ask first', body: 'Printed and worn items carry the logo itself, so the logo rules run the layout: vector artwork, full clear space, minimum 1in wide, and no Trace crossing or framing it in either mode. Check with Tao for the most up to date logos before anything goes to a printer (§05).' },
    video:    { tone: 'carbon', eyebrow: 'Motion · Lead, then Frame', title: 'Lead on the cover, Frame on the end card', body: 'A cover is one headline, so Lead is right — draw it on, do not animate it apart. An end card carries a handle, a thank-you and the logo: several items of equal weight, so Frame the copy block (never the logo). Never animate the logo.' },
    recap:    { tone: 'light',  eyebrow: 'Multi-photo · Frame or none', title: 'Rounded only, or Frame the caption', body: 'Several photos already give the eye plenty to follow, so no Lead across them — it reads as a scratch. Equal 12px media radii, one grid, and if the caption block needs holding together, Frame that block only.' }
  };

  const FORMATS = {
    square: { w: 1080, h: 1080, label: '1080 × 1080 · feed post', note: 'Square feed post. Safe everywhere, tightest on space — keep it to one line of headline.' },
    tall:   { w: 1080, h: 1350, label: '1080 × 1350 · feed post', note: 'The tall feed post. Takes up the most room in someone’s feed, so this is the default.' },
    story:  { w: 1080, h: 1920, label: '1080 × 1920 · story / reel', note: 'Story and Reel size, shown exactly as it posts. The edge margin is the same 9.3% of the width used on every feed post — it is simply measured from Instagram’s safe frame rather than the canvas, since its own buttons cover the top and bottom 10%. Same outer edge, no guides to subtract.' },
    print:  { w: 2550, h: 3300, label: '8.5 × 11 in · 300 dpi print', note: 'Letter portrait for flyers, pit signage and handouts. The dashed box is the 0.25in safe margin — nothing important outside it. Body copy 11pt minimum once printed.' }
  };

  const PALETTES = {
    white: {
      post: WHITE, accent: RED, ink: CARBON, dim: N500,
      tagOnBg: 'rgba(186,20,26,.1)', tagOnFg: EMBER, tagOffBg: '#E5E2E1', tagOffFg: N600,
      scrim: 'rgba(255,255,255,.62)',
      note: 'White ground: red is the accent, carbon is the ink, N500 is everything quiet. The default and the safest.',
      verdict: 'White ground, carbon body copy — the default and the safest.'
    },
    carbon: {
      post: CARBON, accent: WHITE, ink: '#B9B4B2', dim: '#6A6462',
      tagOnBg: WHITE, tagOnFg: CARBON, tagOffBg: 'rgba(255,255,255,.10)', tagOffFg: '#8B8583',
      scrim: 'rgba(24,20,22,.55)',
      note: 'Carbon ground: red never sits on it (2.8:1). White becomes the loud colour instead — whatever you spend the budget on goes pure white, everything else drops back to grey.',
      verdict: 'Carbon ground: the budget is spent in white, not red. Red on carbon is 2.8:1 and fails even as a graphic accent.'
    },
    red: {
      post: RED, accent: WHITE, ink: 'rgba(255,255,255,.66)', dim: 'rgba(255,255,255,.42)',
      tagOnBg: WHITE, tagOnFg: RED, tagOffBg: 'rgba(255,255,255,.16)', tagOffFg: 'rgba(255,255,255,.7)',
      scrim: 'rgba(186,20,26,.58)',
      note: 'Red ground: the whole graphic is already the red, so pure white is the accent. Unspent elements sit at two-thirds white; Ember is only for rules and dividers.',
      verdict: 'Red ground: white is the accent and the ground does the shouting. Keep exactly one element at full white.'
    }
  };

  const CAPTION_TEXT = 'Final: Breakaway 142, Rock City 98.\nNext: Saturday, 11:20.\n\n#Breakaway #FRC3937 #OMGRobots #FIRSTRobotics';
  const TAGS_TEXT = '#Breakaway #FRC3937 #OMGRobots #FIRSTRobotics';

  // ---------------------------------------------------------------- state
  const state = {
    tree: null,
    active: 'how',
    photoMode: 'none',
    photoSrc: null,
    focusX: 50, focusY: 50, zoom: 100,
    docTab: 0,
    docs: { css: '', md: '' },
    fmt: 'css',
    content: 'match',
    bg: 'white',
    reds: { kicker: true, hero: false, device: false, tag: false },
    device: 'trace',
    fields: null,
    format: 'tall',
    baseOnly: false,
    exporting: false,
    crowded: false,
    checks: {},
    copied: {}
  };
  let photoImg = null;

  const field = key => (state.fields && state.fields[key] != null) ? state.fields[key] : RECIPES[state.content][key];

  function setState(patch) {
    Object.assign(state, typeof patch === 'function' ? patch(state) : patch);
    render();
  }

  function set(key, value) {
    if (key === 'content') return setState({ content: value, fields: null, device: value === 'sponsor' ? 'none' : 'trace' });
    if (key === 'fmt') return setState({ fmt: value, docTab: 0 });
    setState({ [key]: value });
  }

  // ---------------------------------------------------------------- library files (§20)
  function docSections() {
    const isMd = state.fmt === 'md';
    const text = state.docs[state.fmt];
    if (!text) return null;
    if (isMd) {
      const heads = [...text.matchAll(/^## (.+)$/gm)];
      if (!heads.length) return null;
      return heads.map((h, k) => ({
        label: h[1].replace(/\*/g, '').trim(),   // headings may hold *emphasis*
        text: text.slice(h.index, k + 1 < heads.length ? heads[k + 1].index : text.length).trimEnd()
      }));
    }
    const marks = [...text.matchAll(/\/\* --- (\d+)\./g)];
    if (!marks.length) return null;
    const chunks = {};
    marks.forEach((m, k) => { chunks[+m[1]] = text.slice(m.index, k + 1 < marks.length ? marks[k + 1].index : text.length).trimEnd(); });
    return CSS_GROUPS.map((g, i) => ({ label: CSS_TABS[i], text: g.map(n => chunks[n] || '').filter(Boolean).join('\n\n') }));
  }

  function docFile() { return state.fmt === 'md' ? 'breakaway.md' : 'breakaway.css'; }

  function loadDocs() {
    ['css', 'md'].forEach(kind => {
      fetch('breakaway.' + kind)
        .then(r => (r.ok ? r.text() : ''))
        .then(t => { if (t) setState(s => ({ docs: Object.assign({}, s.docs, { [kind]: t }) })); })
        .catch(() => {});
    });
  }

  // ---------------------------------------------------------------- clipboard
  function copyText(key) {
    if (key === 'caption') return CAPTION_TEXT;
    if (key === 'tags') return TAGS_TEXT;
    const secs = docSections();
    const fallback = DOC_FALLBACK(docFile());
    if (key === 'docAll') return state.docs[state.fmt] || fallback;
    return secs ? secs[Math.min(state.docTab, secs.length - 1)].text : fallback;
  }

  function copy(key) {
    const text = copyText(key);
    const done = () => {
      setState(s => ({ copied: Object.assign({}, s.copied, { [key]: true }) }));
      setTimeout(() => setState(s => ({ copied: Object.assign({}, s.copied, { [key]: false }) })), 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, () => { legacyCopy(text); done(); });
    } else {
      legacyCopy(text);
      done();
    }
  }

  // Clipboard API needs HTTPS; this keeps copy working on plain-HTTP LAN hosting.
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* blocked */ }
    ta.remove();
  }

  // ---------------------------------------------------------------- photo
  let photoUrl = null;
  function onPhoto(file) {
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { photoImg = img; render(); };
    img.src = photoUrl;
    setState(s => ({ photoSrc: photoUrl, focusX: 50, focusY: 50, zoom: 100, photoMode: s.photoMode === 'none' ? 'bleed' : s.photoMode }));
  }
  function clearPhoto() {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = null; photoImg = null;
    document.getElementById('photo-input').value = '';
    setState({ photoSrc: null, photoMode: 'none', focusX: 50, focusY: 50, zoom: 100 });
  }

  // ---------------------------------------------------------------- PNG export
  function drawCover(x, img, dx, dy, dw, dh, radius) {
    const z = state.zoom / 100;
    const sc = Math.max(dw / img.width, dh / img.height) * z;
    const iw = img.width * sc, ih = img.height * sc;
    const ox = (dw - iw) * (state.focusX / 100);
    const oy = (dh - ih) * (state.focusY / 100);
    x.save();
    x.beginPath();
    if (radius && x.roundRect) x.roundRect(dx, dy, dw, dh, radius); else x.rect(dx, dy, dw, dh);
    x.clip();
    x.drawImage(img, dx + ox, dy + oy, iw, ih);
    x.restore();
  }

  // Greedy word wrap for canvas text; a single over-long word gets its own line.
  function wrapLines(x, text, maxW) {
    const lines = []; let line = '';
    for (const w of String(text).split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else { line = t; }
    }
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }

  async function download() {
    const s = state;
    const F = FORMATS[s.format];
    const P = PALETTES[s.bg];
    const focal = P.accent, ink = P.ink, muted = P.dim;
    const c = document.createElement('canvas');
    c.width = F.w; c.height = F.h;
    const x = c.getContext('2d');
    x.fillStyle = P.post; x.fillRect(0, 0, F.w, F.h);
    if (photoImg && s.photoMode === 'bleed') {
      drawCover(x, photoImg, 0, 0, F.w, F.h, 0);
      x.fillStyle = P.scrim; x.fillRect(0, 0, F.w, F.h);
    }
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { /* ignore */ }
    const pad = Math.round(F.w * 0.093);
    const padY = s.format === 'story' ? Math.round(F.h * 0.10 + pad) : pad;
    const gap = Math.round(F.w * 0.024);
    let eyebrowY = padY;
    if (photoImg && s.photoMode === 'panel') {
      const ph = Math.round(F.h * (s.format === 'square' ? 0.38 : 0.40));
      drawCover(x, photoImg, pad, padY, F.w - pad * 2, ph, Math.round(F.w * 0.028));
      eyebrowY = padY + ph + gap;
    }
    const traceColor = s.reds.device ? focal : P.dim;
    let y = F.h - padY;
    let blockBottom = y;
    if (!s.baseOnly) {
      // tag pill + handle
      const tagText = String(RECIPES[s.content].tag);
      const tagFont = Math.round(F.w * 0.026);
      x.font = '400 ' + tagFont + 'px ui-monospace, monospace';
      const tw = x.measureText(tagText).width;
      const ph = Math.round(tagFont * 2.1), pw = Math.round(tw + tagFont * 2.2);
      const pillY = y - Math.round(ph * 0.78);
      x.fillStyle = s.reds.tag ? P.tagOnBg : P.tagOffBg;
      blockBottom = pillY + ph;
      if (x.roundRect) { x.beginPath(); x.roundRect(pad, pillY, pw, ph, ph / 2); x.fill(); } else x.fillRect(pad, pillY, pw, ph);
      x.fillStyle = s.reds.tag ? P.tagOnFg : P.tagOffFg;
      x.textBaseline = 'middle';
      x.fillText(tagText, pad + Math.round(tagFont * 1.1), pillY + ph / 2);
      x.font = '400 ' + Math.round(F.w * 0.031) + 'px Roboto, sans-serif';
      x.fillStyle = muted; x.textBaseline = 'alphabetic';
      x.fillText('@breakaway3937', pad + pw + Math.round(F.w * 0.022), y);
      y -= Math.round(F.w * 0.075);
      // headline, wrapped bottom-up
      x.font = '600 ' + Math.round(F.w * 0.05) + 'px "Chakra Petch", sans-serif';
      x.fillStyle = ink;
      const lines = wrapLines(x, field('headline'), F.w - pad * 2);
      for (let i = lines.length - 1; i >= 0; i--) { x.fillText(lines[i], pad, y); y -= Math.round(F.w * 0.062); }
      y -= Math.round(F.w * 0.02);
    }
    const traceSw = Math.round(F.w * 0.017);
    const traceDrop = Math.round(F.w * 0.09);
    const strokeSetup = () => { x.strokeStyle = traceColor; x.lineWidth = traceSw; x.lineJoin = 'miter'; x.lineCap = 'butt'; };
    if (s.device === 'trace') {
      const sw = traceSw, drop = traceDrop;
      const flat = Math.round(F.w * 0.5);
      const by = y - Math.round(F.w * 0.02);
      strokeSetup();
      x.beginPath();
      const cxT = pad + drop + flat + sw * 1.9, crT = sw * 1.47;
      x.moveTo(pad, by + drop);
      x.lineTo(pad + drop, by);
      x.lineTo(Math.round(cxT - crT - sw * 0.5 + sw * 0.22), by);
      x.stroke();
      x.beginPath(); x.arc(Math.round(cxT), by, crT, 0, Math.PI * 2); x.stroke();
      y = by - drop - Math.round(F.w * 0.03);
    } else if (s.device === 'frame') {
      y -= Math.round(F.w * 0.02);
    }
    const drawFrame = (railY, bottom) => {
      strokeSetup();
      x.beginPath();
      x.moveTo(pad, railY + traceDrop);
      x.lineTo(pad + traceDrop, railY);
      x.lineTo(F.w - pad, railY);
      x.lineTo(F.w - pad, bottom);
      x.stroke();
    };
    if (!s.baseOnly) {
      const heroPx = Math.round(F.w * (s.content === 'sponsor' ? 0.085 : 0.155));
      x.font = '700 ' + heroPx + 'px "Chakra Petch", sans-serif';
      x.fillStyle = s.reds.hero ? focal : ink;
      // Wrapped bottom-up at line-height 1, exactly as the preview wraps it.
      const heroLines = wrapLines(x, field('hero'), F.w - pad * 2);
      heroLines.slice().reverse().forEach((l, i) => x.fillText(l, pad, y - i * heroPx));
      const heroTop = y - (heroLines.length - 1) * heroPx - Math.round(heroPx * 0.74);
      if (s.device === 'frame') drawFrame(heroTop - Math.round(F.w * 0.03) - traceDrop, blockBottom);
      const kickerPx = Math.round(F.w * 0.028);
      x.font = '600 ' + kickerPx + 'px "Chakra Petch", sans-serif';
      if ('letterSpacing' in x) x.letterSpacing = Math.round(kickerPx * 0.16) + 'px';   // the preview's .16em
      x.fillStyle = s.reds.kicker ? focal : muted;
      x.textBaseline = 'top';
      wrapLines(x, String(field('kicker')).toUpperCase(), F.w - pad * 2)
        .forEach((l, i) => x.fillText(l, pad, eyebrowY + i * Math.round(kickerPx * 1.3)));
      if ('letterSpacing' in x) x.letterSpacing = '0px';
    } else if (s.device === 'frame') {
      drawFrame(y - Math.round(F.w * 0.03) - traceDrop, F.h - padY);
    }
    c.toBlob(b => {
      const u = URL.createObjectURL(b);
      const a = document.createElement('a');
      a.href = u;
      a.download = 'breakaway-' + s.format + (s.baseOnly ? '-base' : '') + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 4000);
    }, 'image/png');
    setState({ exporting: true });
    setTimeout(() => setState({ exporting: false }), 1800);
  }

  // ---------------------------------------------------------------- view model
  function verdicts(P, hasPhoto, hasTrace, redCount) {
    const out = [];
    const ok = t => out.push({ kind: 'ok', glyph: '✓', text: t });
    const bad = t => out.push({ kind: 'bad', glyph: '!', text: t });
    const warn = t => out.push({ kind: 'warn', glyph: '·', text: t });
    const s = state;

    if (redCount === 1) ok('Red budget spent once — the focus is unambiguous.');
    else if (redCount === 0) warn('Nothing is marked as the focus. Legal, but the graphic has no anchor — spend the red somewhere.');
    else bad('Red budget spent ' + redCount + ' times. If two things are red, neither wins — leave one.');

    ok(P.verdict);


    if (s.content === 'sponsor' && s.device === 'trace') bad('A Lead points at one sponsor, which ranks them. §08: on a thank-you use Trace · Frame around the whole block, or no Trace at all.');
    if (s.photoMode !== 'none' && !hasPhoto) warn('Photo mode is on but no image is loaded — upload one, or set the photo back to None.');
    else if (hasPhoto && s.photoMode === 'bleed' && hasTrace) bad('A full-bleed photo and a Trace compete for the same job. §08: when the photo carries the frame, Rounded only — drop the Trace or drop the bleed.');
    else if (hasPhoto && s.photoMode === 'bleed') ok('Full-bleed photo behind a scrim, so the type sits on flat tone and stays readable.');
    else if (hasPhoto && s.photoMode === 'panel') ok('Photo in a 12px Rounded panel — the media radius from §07, with the copy on solid ground below it.');
    if (hasPhoto) ok('Crop is set by hand: ' + s.focusX + '% across, ' + s.focusY + '% down, ' + s.zoom + '% zoom — the export uses these exact values.');
    if (s.device === 'trace') ok('Trace · Lead: 45° entry, one mitered bend, circle landing on the ' + (s.content === 'match' ? 'score' : s.content === 'sponsor' ? 'thank-you' : 'headline') + '.');
    if (s.device === 'frame') ok('Trace · Frame: the rail rides the top edge of the copy block, no terminal circle — right when the block is the message.');
    if (s.device === 'none') ok('No Trace. Rounded boxes alone is always a legal answer (§08).');
    if (s.crowded && !s.baseOnly) bad('The words run into each other at this size. Shorten the headline or the eyebrow, or pick a taller format — the PNG would look the same.');
    if (s.format === 'print') ok('8.5 × 11 at 300 dpi. Keep everything inside the dashed 0.25in margin, and check body copy is 11pt or larger once printed.');
    ok('One message on the graphic — ' + (s.content === 'match' ? 'the score.' : s.content === 'sponsor' ? 'the thank-you.' : 'the subsystem.'));
    return out;
  }

  function view() {
    const s = state;
    const P = PALETTES[s.bg];
    const r = RECIPES[s.content];
    const hasPhoto = !!s.photoSrc;
    const hasTrace = s.device !== 'none';
    const redCount = ['kicker', 'hero', 'device', 'tag'].filter(k => s.reds[k] && (k !== 'device' || hasTrace)).length;
    const tree = s.tree ? TREE[s.tree] : null;
    const checkCount = Object.values(s.checks).filter(Boolean).length;
    const isMd = s.fmt === 'md';
    const secs = docSections();
    const docText = s.docs[s.fmt];
    const file = docFile();
    const v = verdicts(P, hasPhoto, hasTrace, redCount);
    const level = v.some(x => x.kind === 'bad') ? 'fail' : v.some(x => x.kind === 'warn') ? 'warn' : 'ok';

    return {
      P, verdicts: v, level, secs, checkCount, tree,
      // §08 tree
      treeEyebrow: tree ? tree.eyebrow : 'Ten situations',
      treeTitle: tree ? tree.title : 'Pick a situation above',
      treeBody: tree ? tree.body : 'Rounded is already the shell of whatever you are making. This tells you which accent — if any — goes on top of it. Your pick stays highlighted in red.',
      // §09 studio
      formatNote: FORMATS[s.format].note,
      formatLabel: FORMATS[s.format].label,
      recipeNote: r.note,
      groundNote: P.note,
      heroLabel: r.heroLabel,
      hasPhoto,
      photoBtnLabel: hasPhoto ? 'Replace photo…' : 'Upload a photo…',
      photoNote: s.photoMode === 'none'
        ? 'No photo — the ground carries the graphic. Right for scores, stats and thank-yous.'
        : (s.photoMode === 'bleed'
          ? 'Full bleed: the photo fills the frame behind a scrim so type stays readable. §08 — when a photo carries the frame, no accent device.'
          : 'Photo panel: a 12px Rounded crop across the top, copy on solid ground below. The safest way to mix a photo with a score.'),
      focusReadout: s.focusX + '% · ' + s.focusY + '% · ' + s.zoom + '%',
      deviceNote: s.device === 'trace'
        ? 'Lead: a true leading line — 45° in, one bend, circle landing on the focal element. Use it when one thing is the message.'
        : (s.device === 'frame'
          ? 'Frame: the same line used as a rail on the copy block — no circle. Use it when the whole block is the message.'
          : 'No Trace. Always legal, and the right answer whenever a photo already carries the frame.'),
      downloadLabel: s.exporting ? 'Saved to downloads' : 'Download PNG',
      exportNote: s.baseOnly
        ? 'Base graphic: ground plus the Trace only, no words and no logo. Export it and drop it behind a photo, a shirt mockup, a slide, or a printed sign — then add type on top in the right sizes for that place.'
        : 'Exports the ground, the Trace, and your words at full resolution. No logo is generated here, by design — drop the official file on top afterwards, in a corner, with full clear space (§05).',
      previewCaption: s.baseOnly
        ? 'Base-graphic mode: nothing but the ground and the accent, ready to sit under other media.'
        : 'The logo is deliberately absent from both the preview and the export — a generated graphic never bakes it in. Place the official file yourself (§05).',
      verdictChip: level === 'fail' ? 'Off brand' : (level === 'warn' ? 'Allowed' : 'On brand'),
      verdictTitle: level === 'fail' ? 'Fix the flagged rule' : (level === 'warn' ? 'Legal — but read the note' : 'Ship it'),
      showPhotoBleed: hasPhoto && s.photoMode === 'bleed',
      showScrim: hasPhoto && s.photoMode === 'bleed',
      showPhotoPanel: hasPhoto && s.photoMode === 'panel',
      showSafeZones: s.format === 'print',
      showCopy: !s.baseOnly,
      showTrace: s.device === 'trace',
      showFrame: s.device === 'frame',
      fKicker: field('kicker'), fHero: field('hero'), fHeadline: field('headline'),
      tagText: r.tag,
      // §11 + §20 copy buttons
      'copy:caption': s.copied.caption ? 'Copied' : 'Copy caption',
      'copy:tags': s.copied.tags ? 'Copied' : 'Copy hashtags',
      copySectionLabel: s.copied.docSection ? 'Copied this section' : 'Copy this section',
      copyAllLabel: s.copied.docAll ? 'Copied the file' : 'Copy the whole file',
      // §20 viewer
      fmtNote: isMd ? 'Markdown spec — paste into a README, a doc, or an AI prompt.' : 'Stylesheet — link it and the brand is applied.',
      docHref: file,
      dlLabel: 'Download ' + file,
      docMeta: docText ? docText.split('\n').length + ' lines · ' + Math.max(1, Math.round(docText.length / 1024)) + ' KB · ' + file : file,
      docShown: secs ? secs[Math.min(s.docTab, secs.length - 1)].text : (docText || DOC_FALLBACK(file)),
      // §23 checklist
      checkMsg: checkCount === CHECK_TOTAL
        ? 'Clear on all ' + CHECK_TOTAL + ' — publish it.'
        : (checkCount === 0 ? 'Walk the list before anything leaves the team.' : 'Keep going — ' + (CHECK_TOTAL - checkCount) + ' left to confirm.')
    };
  }

  // ---------------------------------------------------------------- render
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const preview = document.getElementById('preview');
  const verdictBox = document.querySelector('.verdict');
  const verdictList = document.getElementById('verdict-list');
  const docTabs = document.getElementById('doc-tabs');
  const treeResult = document.querySelector('.tree-result');
  const checkHead = document.querySelector('.check-head');

  // Keep the active sidebar entry visible: the sidebar scrolls vertically on
  // desktop and the link row scrolls sideways on phones.
  const navEl = document.querySelector('.nav-1');
  const navRow = document.querySelector('.nav-6');
  let lastActive = null;
  function revealNavLink(link) {
    if (!link) return;
    const sideways = getComputedStyle(navRow).overflowX === 'auto';
    const box = sideways ? navRow : navEl;
    const b = box.getBoundingClientRect(), r = link.getBoundingClientRect();
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (sideways) {
      if (r.left < b.left || r.right > b.right) box.scrollBy({ left: r.left - b.left - b.width / 3, behavior });
    } else if (r.top < b.top + 8 || r.bottom > b.bottom - 8) {
      box.scrollBy({ top: r.top - b.top - b.height / 3, behavior });
    }
  }

  // After the preview lays out: does the top text run into the bottom block?
  function checkFit() {
    const vis = el => el && !el.hidden && el.getClientRects().length;
    const top = ['.pv-kicker', '.pv-panel'].map(q => preview.querySelector(q)).filter(vis)
      .reduce((m, el) => Math.max(m, el.getBoundingClientRect().bottom), -Infinity);
    const bottomEls = ['.pv-bottom', '.pv-frame'].map(q => preview.querySelector(q)).filter(vis);
    const bottom = bottomEls.reduce((m, el) => Math.min(m, el.getBoundingClientRect().top), Infinity);
    const crowded = top > -Infinity && bottom < Infinity && bottom < top + 4;
    if (crowded !== state.crowded) setState({ crowded });
  }

  const setOn = (el, on) => { el.classList.toggle('is-on', on); el.setAttribute('aria-pressed', String(on)); };

  function render() {
    const v = view();
    const s = state;

    $$('[data-text]').forEach(el => { const t = v[el.dataset.text]; if (t != null && el.textContent !== String(t)) el.textContent = t; });
    $$('[data-copy-label]').forEach(el => { el.textContent = v['copy:' + el.dataset.copy]; });
    // toggleAttribute, not .hidden: SVG elements have no hidden property.
    $$('[data-show]').forEach(el => el.toggleAttribute('hidden', !v[el.dataset.show]));
    $$('[data-href]').forEach(el => { el.setAttribute('href', v[el.dataset.href]); });
    $$('[data-set]').forEach(el => setOn(el, String(s[el.dataset.set]) === el.dataset.value));
    $$('[data-red]').forEach(el => setOn(el, !!s.reds[el.dataset.red]));
    $$('[data-toggle]').forEach(el => setOn(el, !!s[el.dataset.toggle]));
    $$('[data-preset]').forEach(el => {
      const [fx, fy] = el.dataset.preset.split(',').map(Number);
      setOn(el, s.focusX === fx && s.focusY === fy);
    });
    $$('[data-range]').forEach(el => { if (+el.value !== s[el.dataset.range]) el.value = s[el.dataset.range]; });
    $$('[data-field]').forEach(el => {
      const val = v['f' + el.dataset.field[0].toUpperCase() + el.dataset.field.slice(1)];
      if (el.value !== val && document.activeElement !== el) el.value = val;
    });

    // nav
    $$('.nav-link').forEach(a => {
      const on = a.getAttribute('href') === '#' + s.active;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (s.active !== lastActive) { lastActive = s.active; revealNavLink(document.querySelector('.nav-link.is-active')); }

    // decision tree
    treeResult.dataset.tone = v.tree ? v.tree.tone : 'none';

    // studio preview
    const P = v.P;
    Object.assign(preview.dataset, { format: s.format, content: s.content, device: s.device, photo: s.photoSrc ? s.photoMode : 'none' });
    const css = {
      '--post': P.post,
      '--kicker': s.reds.kicker ? P.accent : P.dim,
      '--hero-color': s.reds.hero ? P.accent : P.ink,
      '--ink': P.ink,
      '--muted': P.dim,
      '--device': s.reds.device ? P.accent : P.dim,
      '--tag-bg': s.reds.tag ? P.tagOnBg : P.tagOffBg,
      '--tag-fg': s.reds.tag ? P.tagOnFg : P.tagOffFg,
      '--scrim': P.scrim,
      '--focus': s.focusX + '% ' + s.focusY + '%',
      '--zoom': (s.zoom / 100).toFixed(3)
    };
    for (const k in css) preview.style.setProperty(k, css[k]);
    preview.querySelectorAll('.pv-photo').forEach(img => {
      if (s.photoSrc) { if (img.getAttribute('src') !== s.photoSrc) img.src = s.photoSrc; } else img.removeAttribute('src');
    });

    requestAnimationFrame(checkFit);
    verdictBox.dataset.level = v.level;
    verdictList.replaceChildren(...v.verdicts.map(item => {
      const row = document.createElement('div');
      row.className = 'verdict-row verdict-row--' + item.kind;
      const dot = document.createElement('span'); dot.className = 'verdict-dot'; dot.textContent = item.glyph;
      const txt = document.createElement('span'); txt.className = 'verdict-text'; txt.textContent = item.text;
      row.append(dot, txt);
      return row;
    }));

    // §20 tabs
    const labels = v.secs ? v.secs.map(x => x.label) : (s.fmt === 'md' ? ['Markdown'] : CSS_TABS);
    const tabIdx = Math.min(s.docTab, labels.length - 1);
    const sig = labels.join('|');
    if (docTabs.dataset.sig !== sig) {
      docTabs.dataset.sig = sig;
      docTabs.replaceChildren(...labels.map((label, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'doc-tab'; b.textContent = label; b.dataset.tab = i;
        return b;
      }));
    }
    docTabs.querySelectorAll('.doc-tab').forEach((b, i) => setOn(b, i === tabIdx));

    // §23 checklist
    $$('[data-check]').forEach(box => {
      const on = !!s.checks[box.dataset.check];
      box.checked = on;
      box.closest('.check-row').classList.toggle('is-on', on);
    });
    checkHead.classList.toggle('is-done', v.checkCount === CHECK_TOTAL);
  }

  // ---------------------------------------------------------------- events
  const actions = {
    clearPhoto,
    download,
    resetFocus: () => setState({ focusX: 50, focusY: 50, zoom: 100 }),
    resetChecks: () => setState({ checks: {} })
  };

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-set],[data-red],[data-toggle],[data-action],[data-copy],[data-preset],[data-tab]');
    if (!t) return;
    const d = t.dataset;
    if (d.set) set(d.set, d.value);
    else if (d.red) setState(s => ({ reds: Object.assign({}, s.reds, { [d.red]: !s.reds[d.red] }) }));
    else if (d.toggle) setState(s => ({ [d.toggle]: !s[d.toggle] }));
    else if (d.action) actions[d.action]();
    else if (d.copy) copy(d.copy);
    else if (d.preset) { const [fx, fy] = d.preset.split(',').map(Number); setState({ focusX: fx, focusY: fy }); }
    else if (d.tab) setState({ docTab: +d.tab });
  });

  // Checklist rows are <label>s around native checkboxes, so click, Space and
  // screen readers all arrive here as one change event.
  document.addEventListener('change', e => {
    const box = e.target.closest('[data-check]');
    if (box) setState(s => ({ checks: Object.assign({}, s.checks, { [box.dataset.check]: box.checked }) }));
  });

  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.range) setState({ [el.dataset.range]: +el.value });
    else if (el.dataset.field) setState(s => ({ fields: Object.assign({}, s.fields, { [el.dataset.field]: el.value }) }));
  });

  document.getElementById('photo-input').addEventListener('change', e => onPhoto(e.target.files && e.target.files[0]));

  // Highlight the sidebar entry for the section in view: the last section whose
  // top has passed a line 30% down the window. Works under the phone top bar too.
  const navSections = NAV_IDS.map(id => document.getElementById(id)).filter(Boolean);
  let navTick = false;
  function syncActive() {
    navTick = false;
    const line = innerHeight * 0.3;
    let hit = navSections[0];
    for (const el of navSections) { if (el.getBoundingClientRect().top <= line) hit = el; else break; }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) hit = navSections[navSections.length - 1];
    if (hit && hit.id !== state.active) setState({ active: hit.id });
  }
  addEventListener('scroll', () => { if (!navTick) { navTick = true; requestAnimationFrame(syncActive); } }, { passive: true });
  addEventListener('resize', syncActive);
  syncActive();

  render();
  loadDocs();
})();
