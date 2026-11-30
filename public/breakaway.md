# Breakaway 3937 — Brand System

Machine-readable extract of the Brand Playbook, v2.5 · 2026 season.
Same values as `breakaway.css` and the playbook page. Paste into a README,
a design doc, a Notion page, or an AI prompt when you need the system as text.

**What this system is for.** We are a team that builds machines that did not exist
last month. The identity is built to say that without ever saying it: hold most of
it back, show one thing at full strength, and date-stamp the progress so anyone
watching can see the line moving. Restraint is the whole effect. A graphic that
shows everything reads as a report; a graphic that shows one number reads as a team
three weeks ahead of you.

**And none of it is sterile.** The frame is strict so that one strange, delightful thing
per piece — one drawn object doing something no rule would have predicted — reads as
deliberate instead of loose. **Whimsy is earned by craft:**
everything playful in this brand is *drawn*, to the same tolerance as the parts we
machine. Playfulness built carelessly looks like a mistake; playfulness built precisely
looks like a team enjoying being this good. One character move per piece — three of
them on the same graphic is a yard sale.

**There are no flaws here, only accidents we kept on purpose.** Half of the best work in
this system started as something that went sideways. An accident becomes a feature the
moment you can name why it is better and do it again deliberately; then it gets written
into this file so the next person inherits it instead of rediscovering it. Until then it
is a flaw.

Three dials sit under every rule below.

| Dial | What it means | How the rules carry it |
|---|---|---|
| **Withhold** | Show less than you know. | One red thing, one message, deep empty space. |
| **Progress** | Everything is a numbered step. | Version stamps, mono data, dated captions. |
| **Ahead** | Speak from where we are going. | Present tense, specs over adjectives, states and counts. |

## Colour

Six values, and a hard cap on how much of the loud one you may spend. The cap is
the point: red used once per graphic reads as a signal, red used four times reads
as decoration.

### Brand

| Name | Hex | Token | Job |
|---|---|---|---|
| Breakaway Red | `#BA141A` | `--bw-red` | The accent. One per graphic. |
| Red hover | `#A21117` | `--bw-red-hover` | Hover state only. |
| Ember | `#8E1519` | `--bw-ember` | Red's shadow: pressed states, red-on-red rules, chart peaks, errors. |
| Graphite | `#59595B` | `--bw-graphite` | Brand grey. Secondary chart series, secondary fields. |
| Carbon | `#181416` | `--bw-carbon` | Body text and dark grounds. Our black. |
| White | `#FFFFFF` | `--bw-white` | The ground. Carries the layout. |

### Print values — locked once proofed

Each Pantone is the closest coated match to the screen colour, measured (ΔE2000
2.2–5.0); the alternative is the second-closest. The first order of any colour is
proofed: the printer shows a swatch next to the screen value, a mentor picks the closer
Pantone, and the winner is written here.

| Colour | HEX | RGB | Pantone (spot) | CMYK (process) | Use in print |
|---|---|---|---|---|---|
| Breakaway Red | `#BA141A` | 186 · 20 · 26 | **7620 C** (or 7621 C) | 5 · 93 · 95 · 15 | Spot for apparel, banners, stickers. Proof it against #BA141A before the first order. |
| Ember | `#8E1519` | 142 · 21 · 25 | **7622 C** (or 7623 C) | 11 · 93 · 92 · 33 | Rules and dividers only, as on screen. |
| Graphite | `#59595B` | 89 · 89 · 91 | **Cool Gray 11 C** (or 425 C) | 70 · 62 · 55 · 11 | Secondary print fields. |
| Carbon | `#181416` | 24 · 20 · 22 | **Neutral Black C** (or 419 C) | 60 · 60 · 50 · 100 | Rich black for large areas. Text and fine lines: K100 only. |
| Field Green | `#17753F` | 23 · 117 · 63 | **356 C** (or 349 C) | 82 · 15 · 88 · 23 | Outreach and success pieces only. |
| White | `#FFFFFF` | 255 · 255 · 255 | — | 0 · 0 · 0 · 0 | Paper or garment. On dark fabric, white ink with an underbase. |

Send **Pantone** for screen-printed apparel, vinyl, stickers and one- or two-colour
jobs; **CMYK** for full-colour printing (flyers, handouts, digital banners);
**HEX/RGB** for screens. Total ink under 300%.

### Grounds by surface — locked

White is for documents. Carbon is for objects. Anything read at arm's length — this
playbook, a flyer, a handout, a slide of body copy — is white ground with carbon ink.
Anything the team owns as a physical thing is carbon: the trailer, apparel, banners,
the pit wall, event backdrops, stickers, story backgrounds. Heather grey is the single
approved alternate object ground, apparel only.

The budget survives the flip — one loud thing either way, and on carbon **white is the
loud colour**. Red stays a fill under white type or on a solid bar, never text. Line
art goes white with red on the one mechanism that matters.

Carbon is the withholding ground. Put a build photo on carbon with one white number
over it and you have said *we are not finished and we are not worried* without a
word of copy. Use it for anything pre-reveal: teasers, countdowns, unveil frames.
White is the ground for anything explained — results, schedules, thanks, documents.

### Neutrals

| Token | Hex | Job |
|---|---|---|
| N50 | `#FAF9F8` | Page background |
| N100 | `#F3F1F0` | Panel / box fill |
| N200 | `#E5E2E1` | Hairlines, chart context bars, table rules |
| N300 | `#CFCBC9` | Card and input borders |
| N400 | `#A6A19E` | Disabled / muted |
| N500 | `#6A6462` | Secondary text |
| N600 | `#443F3D` | Tertiary ink |

### Full primary span

Non-red hues, for charts and data only — never as a second brand accent.
All are usable as fills on white; the "on white" column is the text contrast ratio.

| Name | Hex | Hue | On white | Use |
|---|---|---|---|---|
| Breakaway Red | `#BA141A` | red | 6.6:1 | The focus series |
| Ember | `#8E1519` | deep red | 9.1:1 | The single peak / record |
| Clay | `#C2571B` | orange | 4.6:1 | Categorical |
| Amber | `#E08A1E` | amber | 2.4:1 | Pending status, fills only |
| Ochre | `#C9A227` | yellow | 2.2:1 | Fills only, never text |
| **Field Green** | **`#17753F`** | **green** | **5.2:1** | **Our green: success, growth, outreach** |
| Pine | `#10552E` | deep green | 8.0:1 | Deep end of a green ramp, green-on-green rules |
| Sprout | `#7FB98F` | light green | 1.9:1 | Light end of a green ramp, fills only |
| Spruce | `#2E8B7F` | teal | 4.3:1 | Online status, categorical |
| Harbor | `#2B3A67` | blue | 10.4:1 | Categorical, the "other" series |
| Sky | `#3F6FB5` | light blue | 4.3:1 | Categorical |
| Plum | `#6B4E71` | violet | 6.5:1 | Categorical |

**Green ramp:** `#7FB98F` → `#17753F` → `#10552E`

Field Green is the only green in the system. It is a true green — no lime, no mint,
no neon. It reads as "good / passed / growing" next to red without competing with it,
which is why status dots use `#2E8B7F` for *online* but success messaging uses
`#17753F`. Do not tint the brand red toward green to make a "neutral" middle.

### Status

| State | Hex |
|---|---|
| Online | `#2E8B7F` |
| Pending | `#E08A1E` |
| Fault | `#BA141A` |
| Idle | `#A6A19E` |
| Success (messaging) | `#17753F` |

### Warning lights (UI status)

Four states only. Each has a **lamp** (dot or bar, full strength), a **tint** (panel
behind it) and an **ink** (text on that tint, always AA). Never a fifth state, never
the lamp colour as text on white, never red and green swapped — red always stops you.

| State | Lamp | Tint | Ink | Means |
|---|---|---|---|---|
| Go | `#17753F` | `rgba(23,117,63,.10)` | `#0F4A29` | Passing, online, ready, in tolerance |
| Caution | `#E08A1E` | `rgba(224,138,30,.14)` | `#6E4008` | Pending, queued, drifting, unverified |
| Stop | `#BA141A` | `rgba(186,20,26,.10)` | `#8E1519` | Failed, offline, blocked, out of spec |
| Off | `#A6A19E` | `#F3F1F0` | `#443F3D` | Idle, disabled, no data |

Tokens: `--bw-go` / `--bw-caution` / `--bw-stop` / `--bw-off`, each with `-tint` and
`-ink`. Component: `.bw-lamp` + `--go` / `--caution` / `--stop` / `--off`.

Never colour alone — about 1 in 12 people cannot separate our red from our green, so
every state also carries a word, glyph or position. A Stop lamp does not spend the red
budget (it is functional, not expressive), but do not put a red CTA on a screen that is
showing a Stop state.

### Chart ramps

- **Categorical (≤6):** `#BA141A` `#2B3A67` `#E08A1E` `#2E8B7F` `#6B4E71` `#59595B`
- **Sequential:** `#FBE4E5` `#F3AEB1` `#E77B7F` `#D8474C` `#BA141A` `#8E1519`
- **Diverging:** `#2B3A67` `#6E7FA8` `#B9C2D8` `#EEEBEA` `#E79B9E` `#D8555A` `#BA141A`
- **Green (pass / growth):** `#7FB98F` `#17753F` `#10552E`

### Contrast — measured, not guessed

| Pair | Ratio | Verdict |
|---|---|---|
| Carbon on white | 15.3:1 | Body default |
| Red on white | 6.6:1 | AA at any size |
| White on red | 6.6:1 | Fine |
| Graphite on white | 7.1:1 | Fine |
| Field Green on white | 5.2:1 | AA at any size |
| Red on carbon | 2.8:1 | **Never** |

### The red budget — locked

Every graphic gets exactly one red thing: the score, the CTA, the eyebrow, *or* the
accent device. Everything else is carbon, grey, or white. On carbon and red grounds
red is replaced by white — the budget still exists, white is the loud colour.

Spend the budget on the thing that is *newest*: the number nobody has seen, the date
that just moved, the part that ships this week. Red on a decorative shape is a wasted
signal.

## Type

Two faces. Chakra Petch is short, punchy, numeric. Roboto is sentences.

- `--bw-display: "Chakra Petch", system-ui, sans-serif` — weights 500 / 600 / 700
- `--bw-body: "Roboto", system-ui, sans-serif` — weights 400 / 500 / 700
- `--bw-mono: ui-monospace, "JetBrains Mono", monospace`

ARDestine is frozen inside the logo artwork only. Non-commercial licence — never
install it, never set live text in it.

| Token | Size / LH | Face | Use |
|---|---|---|---|
| Display XL | 56 / 1.0 | Chakra Petch 700 | Hero, social score |
| Display L | 36 / 1.05 | Chakra Petch 700 | Page and slide titles |
| H1 | 28 / 1.15 | Chakra Petch 700 | Section headings |
| H2 | 22 / 1.25 | Chakra Petch 600 | Subsections |
| Lead | 18 / 1.6 | Roboto 400 | Intro paragraph |
| Body L | 16 / 1.6 | Roboto 400 | Long-form reading: articles, handouts, pages read top to bottom. 66 characters a line. |
| Body | 14 / 1.6 | Roboto 400 | Everything else: UI, cards, short text |
| Small | 12 / 1.5 | Roboto 400 | Captions, meta |
| Eyebrow | 11 / 1.4 | Chakra Petch 600, `.16em`, uppercase | Kickers, labels |
| Mono | 13 / 1.5 | Mono, tabular | Data, figures |

**Mono is the future-tense face.** Anything measured, versioned, timed or dated goes
in Mono, tabular figures, and it goes in unglamorously: `INTAKE v4 · 0.9 s · 2026-02-11`.
Mono is how a graphic says *this was recorded, not written*. Never set a sentence in it,
never use it for a headline, and never fake a readout with numbers we did not measure.

**Eyebrow is the state line.** Four words are approved as standalone eyebrows —
`STANDBY` `IN BUILD` `LIVE` `CLEAR` — one per graphic, upper case, never invented.
An eyebrow tells the reader where we are in a sequence; it is not a slogan slot.

**The Substitution — display only.** One drawn object may stand in for one
character. This is the system's licence to be playful in
type, and it comes with hard edges — *exactly one letter, exactly one object,* and the
object must be something we build, play, or stand on (a part, a game piece, our own mark).
Never a stock icon, never two in one word. Wordmarks, shirt fronts and banner headlines
only: never in the logo, never in body copy, never in an eyebrow, never in data. It must
still read at arm's length; if someone has to work out the word, redraw it — the joke is
not worth the name. And it is always *drawn*: a substitution that looks dropped in from a
clip-art library reads as a mistake and takes the rest of the piece down with it.

**Body or Body L?** Body (14) is the default — interfaces, cards, short text. Anything read
for more than a few lines — an article, a handout, a web page — is Body L (16), kept to
about 66 characters a line (`.bw-prose`). Both need 4.5:1 contrast; neither counts as
large text.

Minimums: slide body ≥ 24px at 1920×1080, print body ≥ 11pt, mobile hit targets ≥ 44px.

## Space & radius

Rounded is the shell: any box you draw has rounded corners, never sharp.

| Token | Value | Use |
|---|---|---|
| `--bw-r-pill` | 999px | Tags and chips |
| `--bw-r-btn` | 10px | Buttons and inputs |
| `--bw-r-media` | 12px | Images and media |
| `--bw-r-card` | 14px | Cards and callouts |
| `--bw-r-banner` | 18px | Banners and big panels |

One radius per shape; never mix a sharp box next to a rounded one.

**Rounded is the system smiling.** A sharp box reads as caution tape; a rounded box reads
as a machine you are allowed to stand next to. The warmth is already in the geometry
before anyone draws anything — which is exactly why the geometry can stay this strict
everywhere else. It is the one place this system is soft on purpose, so it can be hard
everywhere else.

Spacing scale, 4px base: `4 · 8 · 12 · 16 · 20 · 26 · 34 · 48 · 64`
(`--bw-s1` … `--bw-s9`). Hairline `1px #E5E2E1`; border `1.5px #CFCBC9`;
section rule `2px #181416`. Focus ring `0 0 0 3px rgba(186,20,26,.4)`.

Empty space is the cheapest mystery we own. When a layout feels thin, the answer is
almost never another element — it is a bigger step on the scale under the one element
that matters.

## Components

Class names are `bw-block--modifier`, all prefixed `bw-`. Grounds are set on a
wrapper (`bw-on-light` / `bw-on-n50` / `bw-on-dark` / `bw-on-red`) and the
components inside reverse themselves.

| Component | Classes |
|---|---|
| Button | `bw-btn` + `--primary` / `--secondary` / `--ghost`, `--sm` / `--lg` |
| Chip | `bw-chip` + `--red` / `--solid` / `--alert` / `--level` |
| Level badge | `bw-chip bw-chip--level` + `--locked` / `--pick` / `--yours` |
| Card | `bw-card` + `--dark` / `--flat`; `bw-banner`, `bw-callout` |
| Media | `bw-media` (12px radius, clipped) |
| Form | `bw-field`, `bw-label`, `bw-input`, `bw-select`, `bw-textarea`, `bw-help`, `bw-error` |
| Table | `bw-table`, `td.bw-num`, `.bw-highlight` (one per table) |
| Status | `bw-dot` + `--online` / `--pending` / `--fault` / `--idle` |
| The Trace | `bw-trace` + `--slide` / `--doc` |
| Type | `bw-display-xl`, `bw-display-l`, `bw-h1`, `bw-h2`, `bw-lead`, `bw-body`, `bw-small`, `bw-eyebrow`, `bw-mono`, `bw-score` |
| Focal | `bw-focal` — one per screen |

**The sponsor wall.** The bottom third of any shirt back, banner or programme. Every logo
knocked out to **pure white**, none in its own brand colour, on a grid in two or three
tiers by contribution — largest first, equal optical weight within a tier, equal gutters.
Nothing overlaps and nothing is squeezed: a fourth tier beats a crowded third. The wall
carries no character devices and is never abbreviated to "and more" — this is the one
block that is pure respect, and it is set plainly for exactly that reason.

**Apparel stack.** Shirt backs run one fixed stack, top to bottom: wordmark → character
move → HARDING ACADEMY ROBOTICS lockup → sponsor wall. The order never changes and nothing
is inserted between tiers — the frame is what lets the middle tier be strange. Carbon
ground by default; heather grey is the one approved alternate, and on grey the line art
keeps its black keyline.

## Devices

Two shapes only: **Rounded** boxes (the shell) and **the Trace** (one per graphic).
The Trace has exactly two modes, and you must be able to name which one you are using
and what it is acting on.

The Trace is the system's pointing finger: it is the moment the layout stops being
neutral and tells you where to look. That is why there is only ever one. A second
Trace is a second opinion.

**A port, not a period.** Every use of the Trace that has worked shares one reading: the
lines arrive from off-frame, step once, and stop in an *open* circle. Nothing closes, nothing is filled. It is a signal in transit — the sentence is not
finished, and something is on its way. Keep that reading in every mode. A filled terminal
is a full stop; a trace that begins and ends inside the frame has gone nowhere. The Trace
is anticipation with a ruler through it.

**Trace · Lead** — a true leading line. 45° entry from the nearest corner → one mitered
bend to flat → flat run ≥ 1.5× the width of the element it leads to → hollow circle
terminal, diameter ≈ 2.5× stroke, same weight. The circle must land **on** the focal
element. Use when one thing is the message: score, date, award, one headline.

**Trace · Frame** — the same line used as a rail. Same 45° entry and mitered corners,
but it runs the full top edge of one block and turns down once along that block's far
side, ending flush with its bottom edge. No circle. The rail must touch the block on
both edges it runs along. Use when the block is the message: schedules, stat pairs,
quotes, sponsor rows.

**Trace · Circuit** — the Trace used as a surface rather than a pointer. Not one line
pointing at one thing but a *field* of hairline traces in the empty bands above and below the type.
Two to six traces; each runs horizontally and bleeds off at least one edge; each has
exactly one dogleg (flat → 45° step → flat) and every dogleg in a group steps the same
direction, staggered so no two land at the same x. Ends that stop inside the panel take
a hollow circle, diameter ≈ 6× stroke. Hairline weight — about one sixth of a Lead
stroke, identical across every trace in the field. **White on carbon only, never red:**
Circuit is the ground, not the signal. Large format only — trailer, banner, pit wall,
apparel, event backdrop, story background, slide section-opener — never a standard feed
post and never below about a foot of printed width. Circuit **is** the graphic's one
device: run it and you do not also run Lead or Frame. Traces never touch type, logo or
photograph.

**No Trace** when neither applies, or when a photo already carries the frame.

**The Break.** One deliberate interruption is allowed, and only one: a curve that stops
short of closing, a trace that steps instead of running straight, a drawn element that
overruns its own frame. It is what keeps a ruled layout from going sterile, and it works only when it
is the *second* thing you notice, never the first. A break you see before the message is
not a break, it is a mess.

**The Portrait.** The machine drawn from CAD as white line art on carbon, in profile, no
shading and no gradient, with **red filling exactly one mechanism** — the one that is the
story. It is the red budget applied to a drawing, it is affection rendered as a drafting
exercise, and it is the most Breakaway thing we make. Photographs show what the robot
looks like; the portrait shows what we think of it.

Both modes are one continuous line: never a 90° entry, never a third bend, never two
circles, never both modes on one graphic, never rounded corners. Stroke: social hero
6–8px, slide 5–6px, document accent 2–3px. Red on light, white on dark. The logo is
never a device and is never led to or framed by one.

The Trace markup:

```html
<svg class="bw-trace" viewBox="0 0 300 62" aria-hidden="true">
  <path d="M10,54 L52,14 L252,14"/>
  <circle cx="264" cy="14" r="9"/>
</svg>
```

Geometry is locked: 45° entry from the nearest corner, one mitered bend, flat run
≥ 1.5× the width of what it leads to, hollow circle terminal at the same stroke
weight. One per graphic, and only when there is a single focal element (Lead) or a
single block that is the message (Frame).

## Voice

Same three dials as the visuals: **withhold**, **progress**, **ahead**. The image
holds attention; the caption decides what the reader thinks we are.

### The rules

1. **Say less than you know.** One fact, stated flat, beats three facts and an
   adjective. If a caption explains the photo, cut the explanation.
2. **Number the step.** Nothing we post is a one-off — it is v3, day 14, match 6,
   the second prototype. Give the reader the index and they can feel the slope.
3. **Present and forward tense.** "The intake is on the robot" and "Saturday, 11:20."
   Past tense only for results, which are the one thing we state plainly.
4. **Specs, not adjectives.** `2.6 s cycle` is mysterious. "Super fast" is not.
   Never publish a number we did not measure.
5. **Warmth is never withheld.** Sponsors, mentors, volunteers, rookies and other
   teams get named, thanked, and fully explained. Mystery is for our machine, never
   for our people.
6. **Never mysterious about**: safety, consent, event logistics, where minors will be,
   or anything a parent needs to read plainly.

### Words

| Use | Avoid |
|---|---|
| built, shipped, measured, cut, iterated, v4, in tolerance | crushed it, insane, epic, blessed |
| next, ahead, standby, unveil, T-minus, day 14 | soon-ish, stay tuned!!, coming up guys |
| 2.6 s, 142–98, ±0.4 mm, 11:20 | super fast, way better, a lot lighter |
| thank you, by name, in full | shoutout to everyone who helped 🙏 |

Sentence length is a device. Short lines read as certainty. One long sentence per
caption, at most, and it is the one doing the thanking.

### The five caption patterns

Every post is one of these five. If a caption is not one of them, it is two posts.

**1 · The Withhold** — pre-reveal. One detail, no context, no promise of a reveal date
unless the date is set.
> Something on this robot moves faster than it did last week.
> INTAKE v4 · 0.9 s

**2 · The Step** — progress with an index. This is the workhorse: it is what makes a
season look like a line instead of a scatter.
> Day 14. Third intake, first one that holds a cycle under a second.
> 2.6 s → 1.7 s → 0.9 s.

**3 · The Count** — a fixed future point. Only post a countdown for a date that cannot
move.
> T-minus 6 days. Rock City, 11:20 Saturday.

**4 · The Unveil** — the release. Plain, complete, no teasing after the fact. The
withholding ends the second the thing is public.
> This is the 2026 robot. 118 lb, 0.9 s cycle, four-bar intake, swerve on all corners.
> Built by 22 students in Searcy, Arkansas.

**5 · The Credit** — thanks. Full names, full sentences, no mystery, no shorthand.
> The four-bar in that photo was machined on Sanders Manufacturing's Haas after hours.
> Thank you to Dale Sanders and the second-shift crew, who stayed late twice for us.

### Results are stated flat

Results are the one place we withhold nothing and dress up nothing.
> Final: Breakaway 142, Rock City 98.
> Next: Saturday, 11:20.

A hard match is a step, not a defeat, and is written the same way:
> Final: Breakaway 88, Cabot 104. Intake jammed twice in qualifying — the fix is on the
> bench tonight.

### Before / after

| Was | Is |
|---|---|
| "Our robot is looking SO good this year 🔥🔥" | "INTAKE v4 · 0.9 s. Day 14." |
| "Big win today!! So proud of this team!" | "Final: Breakaway 142, Rock City 98. Next: Saturday, 11:20." |
| "Can't wait for competition, stay tuned!" | "T-minus 6 days. Rock City." |
| "Thanks to all our amazing sponsors!" | "Thank you to Dale Sanders and the second-shift crew at Sanders Manufacturing, who machined our four-bar after hours." |

### The permanent line

**Standing on the shoulders of giants.** Not seasonal and never rewritten — the
sentence about the mentors, alumni and sponsors who got us here. It belongs on the
trailer, the banner and the closing slide of any presentation, and it is never crowded
by a second line.

### Hashtags

`#Breakaway #FRC3937 #OMGRobots #FIRSTRobotics` — every post, at the end, never in
the middle of a sentence, never more than these four.

## *FIRST*® & sponsor marks

Two kinds of mark sit next to ours and neither belongs to us. The marks of *FIRST* follow the rules of *FIRST* — “strictly enforced”, in their words. A sponsor's logo follows the sponsor's. Our own logo still goes through Tao (§05).

> **Their file, their rules, unaltered.** *FIRST* logos come from [firstinspires.org/brand](https://www.firstinspires.org/brand). A sponsor's logo comes from the sponsor — their brand page, or the file they send us. Never from an image search, a screenshot, or last season's banner. If you can't get the official file, type the name in Roboto instead of improvising a logo.

### Writing *FIRST*

| | |
|---|---|
| **Always** | *FIRST* in capitals and italics, every time. Add ® after the first *FIRST* in a headline and the first in body text: *FIRST*® Robotics Competition. |
| **Never** | Possessive or plural — not “*FIRST*’s”, not “*FIRST*s”. Write “the mission of *FIRST*”, “*FIRST* teams”. Never bold *FIRST* on its own; only when the whole line is bold. |
| **The program** | *FIRST*® Robotics Competition in full the first time in a piece. After that, FRC is fine. |
| **Their terms** | Gracious Professionalism® and Coopertition® are *FIRST* trademarks: capitalised as shown, ® on first use. |
| **No italics?** | Bios, hashtags and alt text can’t italicise. Plain capitals there: FIRST. |

### *FIRST* logos

**Using them.** Only on material about our *FIRST* team and season — posts, shirts, giveaways, videos, the website — and only with our team name or number on the same piece. Full-colour version first; the one-colour versions in black or white only.

**Space & size.** Clear space on every side equal to the “F” in the *FIRST* wordmark. The FRC logo at least 60px / 0.5in tall; the *FIRST* horizontal logo at least 30px / 0.25in. Smaller than that, type *FIRST*® Robotics Competition in Roboto Bold Italic instead.

**Never.** Recolour it — their red is #ED1C24, ours is #BA141A, and the two never touch. Lock it up with our logo. Animate, crop, rotate, outline or add to it. Put it on a busy photo. Use *FIRST* marks on anything we sell without checking the *FIRST* trademark policy first.

### Sponsor logos

**The file.** Ask the sponsor, or take it from their own brand page. Use the version they make for the ground you are on — reversed on carbon or red — or set it on a white panel. Never recolour, outline or redraw it to fit our palette.

**Size & order.** Sponsor logos on one graphic share one optical height, unless sponsor levels set tiers — then top tier first, alphabetical within a tier. Partner marks never spend the red budget and never sit beside our one red thing (§03).

**Ask first.** The thank-you post and the sponsor wall are the thanks we agreed to. A shirt, the robot, a banner, a video, a deck for someone else: ask the sponsor first, through the mentor who works with them. The thanks is always in words too (§11).

## Photos & video

The studio covers crop and placement (§09). This covers what goes in the frame, and what never does.

> **Safety glasses on. Permission on file.** Anyone in the shop or the pit wears safety glasses in the photo — no exceptions, no “they had just taken them off”. Nobody under 18 is posted unless the team has their photo permission. If either is in doubt, pick another photo or ask a mentor.

### What we shoot

**The robot.** Eye level or a little below, straight-on or three-quarter, on a plain ground. One subsystem per photo for a Step post, sharp where the caption’s number lives.

**People.** Hands on the work, eyes on the task. Real moments over posed ones; save the line-up for the team photo. Students are named only as §12 allows.

**Never in frame.** Anyone without safety glasses in the shop or pit. Another team’s students as the subject without that team’s okay. Screens, whiteboards or paperwork with private details. Anything that shows where students are right now.

### Credit & honesty

| | |
|---|---|
| **Not ours** | Photos from *FIRST*, event photographers, other teams or parents need the owner’s okay and a credit in the caption: “Photo: Name.” |
| **Edits** | Crop, exposure and colour are fine. Adding or removing people or parts, or generating an image of the robot or a person, is not. A photo we post is a record, like a number we measured (§11). |
| **Timing** | Post where we were after we have left it. Live location tags never. |

### Video

**First two seconds.** Open on the thing — the robot moving, the score, the part. No intro card, no logo sting.

**Captions.** Every video with speech has captions: turn on the platform’s auto-captions, then read them and fix names and numbers before posting. On-screen text stays up long enough to read twice.

**Sound & motion.** Music only from the platform’s licensed library. The logo never animates (§05); the Trace draws on, never apart (§08). Nothing flashes more than three times a second.

## Writing & word list

§11 is how a caption sounds. This is the rest: how the tone moves, what we call ourselves and everyone else, and how we write about people.

### Voice stays, tone moves

The voice never changes: flat, specific, measured, warm to people. The tone follows what the reader is feeling.

| | |
|---|---|
| **A win** | Stated flat: the score, then what is next. No exclamation marks (§11). |
| **A loss** | The same format as a win, plus the step: what we fix next. Never blame a referee, a partner or an opponent. |
| **Elimination** | Thank the alliance by team name and number, then the next date. No post-mortem in public. |
| **Injury or incident** | Not ours to post. A mentor handles it, and scheduled posts pause (§13). |
| **Asking for support** | Plain and specific: what it buys, in numbers. No guilt, no urgency we invented. |
| **For parents** | Logistics first — what, when, where, who to contact. No mystery and no teasers. |

### Our name

| | |
|---|---|
| **First mention** | Breakaway, *FIRST*® Robotics Competition Team 3937. |
| **After that** | Breakaway — or 3937 in results, tables and match lists. |
| **On graphics** | Breakaway 3937, or the logo, which already carries it (§05). |
| **Handle** | @breakaway3937, on every platform (§13). |
| **Never** | BreakAway · Break Away · Breakaways. |

### Everyone else

| | |
|---|---|
| **Other teams** | Their name the way they write it, with their number on first mention. |
| **Sponsors** | Their exact name, spelled and capitalised their way — check their website, not memory. |
| **Events** | The official event name on first mention, the short name after: Rock City Regional, then Rock City. |
| ***FIRST*** | See §06. |

### Numbers & time

| | |
|---|---|
| **Units** | Always, with a space: 0.9 s, 118 lb, ±0.4 mm. Mono on graphics (§04). |
| **Times** | As the event schedule prints them, in local time. |
| **Days** | By name inside the coming week (Saturday), by date beyond it (March 14). |

### Writing about people

| | |
|---|---|
| **Students** | First name only, unless they have said yes to their full name. |
| **Adults we thank** | Mentors, sponsors and volunteers by full name, in full sentences (§11). |
| **Names** | Spelled their way. Ask; don’t guess. If you need a pronoun, use theirs — when unsure, use their name. |
| **Everyone** | “Everyone” or “the team”, not “guys”. Age, disability or health only when it is the point and they have agreed. |
| **Credit** | Name who did the work: “Designed by …”, not “the team designed”. |

## Social accounts

The accounts are team property: run by students, held by mentors.

**Handle & profile.** @breakaway3937 on every platform. The avatar is the badge, white on a red circle — the file comes from Tao (§05). The same bio everywhere: *FIRST*® Robotics Competition Team 3937 · Searcy, Arkansas.

**Logins.** At least two mentors hold every login, in a password manager a mentor controls — never in a group chat, a doc, or one student’s phone. Two-factor on every account. When someone with access leaves, change the password that week.

**Messages.** No private one-to-one conversations between an adult and a student on a team account. Anyone asking where students are, or for photos of them, goes to a mentor, unanswered. See the *FIRST*® Youth Protection Program.

### Posting

| | |
|---|---|
| **Two people** | One drafts; a second runs the pre-publish check (§23); then it posts. |
| **Timing** | Results once the match is official. Places after we have left them. Bad news — ours or the community’s — pauses the whole schedule. |
| **Never ask** | For likes, follows or shares. The post earns them or it doesn’t. |
| **Comments** | Reply as the team, in the voice (§12). Never argue. Hide spam and abuse; screenshot anything threatening and send it to a mentor before deleting it. |
| **Other teams** | Congratulate by name and number. Nothing about another team’s robot, loss or students you would not say to them in the pit — Gracious Professionalism®. |

## Accessibility

A post someone can’t read isn’t on-brand. Contrast is already measured (§03); these rules cover everything else.

> **Every word on a graphic is also in text.** Screen readers can’t read a picture. The score, the date or the thank-you on the graphic goes in the caption or the alt text, word for word.

### The rules

| | |
|---|---|
| **Alt text** | Every image. Say what is in it and why it was posted, in one or two sentences: “The four-bar intake, version 4, holding a game piece.” For a chart, the numbers — never just “a chart”. On Instagram it is under Advanced settings → Accessibility. |
| **Captions** | Every video with speech, checked by hand (§10). |
| **Hashtags** | A capital at each word — #OMGRobots, not #omgrobots — so screen readers say the words. At the end, never mid-sentence (§11). |
| **Colour alone** | Never the only signal. A red bar also gets a label; a status also gets a word (§18). |
| **Links** | Say where they go — “Sponsor packet (PDF)” — never “click here”. |
| **Emoji** | One at most, at the end. Each one is read aloud by name. |
| **Acronyms** | Spelled out the first time in a piece: Rock City Regional before RCR. |
| **Size** | Text above the minimum for where it is going (§16). No fine print on a graphic. |

## Ownership & changes

Who decides what, how a rule changes, and what changed.

### Who decides

| | |
|---|---|
| **Logos** | Tao — artwork, files, versions, and any use on anything that leaves the team. Only Tao (§05). |
| **Colour, type, layout, safety** | A mentor. |
| **Printed and worn items** | A mentor checks a proof — printed, or the printer’s digital proof — before anything is ordered. Logo placement on it goes to Tao. |
| **Sponsor logos beyond thanks** | The sponsor, through the mentor who works with them (§06). |
| ***FIRST* marks on anything sold** | *FIRST* — [marketing@firstinspires.org](mailto:marketing@firstinspires.org); allow five business days. |
| **Your-call decisions** | Nobody. That is the point (§01). |

### Changing a rule

| | |
|---|---|
| **Suggest it** | Open an issue at [github.com/Breakaway-3937/brand-playbook](https://github.com/Breakaway-3937/brand-playbook/issues), or tell a mentor. |
| **Earn it** | A new rule passes the happy-accident test first (§02), then changes for everyone at once: this page, breakaway.css and breakaway.md together. |
| **Reuse** | The site’s code is open (Apache-2.0). The name, logos, design and words are the team’s — all rights reserved; see [BRAND-LICENSE.md](https://github.com/Breakaway-3937/brand-playbook/blob/main/BRAND-LICENSE.md). |

### Changelog

- **v2.5 · 2026-11-30** — Type scale rebased on 14px body (major third, ×1.25): Body 16 → 14, new Body L 16 for long-form, Small 14 → 12, Eyebrow 12 → 11, Display L 40 → 36, H1 30 → 28. The playbook’s own text follows it.
- **v2.4 · 2026-11-30** — New sections redrawn as readable layouts. Phone layout for the whole playbook. Sidebar follows you as you scroll. Studio preview fits the screen in every format, and the PNG matches the preview for long names.
- **v2.3 · 2026-11-30** — Print values added to §03: closest Pantone (spot) and CMYK (process) for every brand colour, with a proof-before-first-order rule.
- **v2.2 · 2026-11-30** — Added §06 *FIRST* & sponsor marks, §10 Photos & video, §12 Writing & word list, §13 Social accounts, §14 Accessibility and §21 Ownership & changes. Five checks added to §23. Hashtags capitalised for screen readers. Sections renumbered.
- **v2.1 · 2026 season** — The playbook before this log began: layout studio, code library and checklist.

## Rules & checks

Rule levels — every section of the playbook carries these as badges:

- **Locked** — reproduce exactly. Escalate to a mentor rather than improvising.
- **Pick one** — choose any listed option; never combine two, never invent a sixth.
- **Your call** — design it. No approval needed.

### The happy-accident test

Before a new idea becomes a rule, it survives three questions:

1. **Can you name why it is better?** Out loud, one sentence, without the word "cool".
   "The line stopping short is what makes it read as unfinished on purpose" counts.
   "It just looks right" does not.
2. **Can you do it again on purpose?** If you cannot reproduce it you do not have a
   device, you have a one-off. Reproducible is the difference between a style and a smudge.
3. **Does it survive the frame?** One red thing, one message, one device, rounded corners,
   real type. If the idea needs the rules bent to work, it is a flaw wearing a costume.

Three yeses and it belongs to the team — write it into this file. Any no and it is a
flaw: fix it, and keep the file.

Pre-publish check (all sixteen must clear):

1. Exactly one red thing on the graphic, and it is the newest thing on it. (§03)
2. Body text is carbon — no red text on a dark ground. (§03)
3. Headline in Chakra Petch, sentences in Roboto, measured values in Mono. (§04)
4. Official logo file, unaltered, with full clear space. (§05)
5. One radius per element, nothing sharp mixed in. (§07)
6. One Trace at most — Lead, Frame or Circuit — acting on something nameable. (§08)
7. One message: a score, or a date, or a thank-you. (§11)
8. The caption is one of the five patterns, and every number in it was measured. (§11)
9. Correct size for the graphic, text above the minimum. (§16)
10. Right ground for the surface: white for documents, carbon for objects. (§03)
11. No minor named or shown without consent. (§11)
12. *FIRST* written in capitals and italics, ® on first use; *FIRST* and sponsor logos from their own files, unaltered. (§06)
13. Everyone in a shop or pit photo is wearing safety glasses. (§10)
14. Every word on the graphic is also in the caption or alt text. (§14)
15. Video has captions, read and fixed by hand. (§14)
16. A second person ran this list, and the post shows nowhere students are right now. (§13)

Logo: artwork is not published in this extract on purpose.
**Check with Tao for the most up to date logos.** Never source a logo from a slide
deck, an old post, the website, or an image search. Vector for anything printed,
cut, or embroidered. Never recolour, stretch, outline, box, crop, or redraw it, and
never use it as a device.

Sizes: Instagram 1080×1350 / 1080×1080 / 1080×1920 (10% story margin);
slides 1920×1080; print 8.5×11 in at 300 dpi with a 0.25in safe margin;
banners CMYK, 0.125in bleed, logo ≥ 1in wide.
