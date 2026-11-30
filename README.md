# Breakaway 3937 — Brand Playbook

The team's brand system as a website: color and the red budget, type, logo, the
Trace, a layout studio that exports on-brand PNGs, caption voice, specs by place,
and the pre-publish checklist.

**Live:** https://brand.bh-stack.com

## How it is hosted

```
pull request ──► CI (html, links, dry-run bundle) + security checks
      │
merge to main ──► Deploy: checks → wrangler deploy → smoke test on the live URL
                        │
            Cloudflare serves public/ from its edge (Workers static assets)

home Forgejo mirror pulls this repo hourly — the off-GitHub copy
```

Nothing runs in the house: the site stays up when home power or internet doesn't.
It is plain HTML/CSS/JS with no build step; `public/` is exactly what is served.

## Layout

| Path | What it is |
|---|---|
| `public/index.html` | the page (markup only) |
| `public/css/main.css` | site styles: base, shared patterns, per-section styles, interactive states |
| `public/css/fonts.css` | self-hosted Chakra Petch + Roboto |
| `public/js/main.js` | layout studio, PNG export, decision tree, code viewer, checklist, nav |
| `public/breakaway.css`, `public/breakaway.md` | the brand library files the page offers for download |
| `public/_headers` | security headers (strict CSP) and caching; read by Cloudflare, never served |
| `wrangler.jsonc` | Cloudflare config: Worker name, account, custom domain |
| `scripts/` | link checker and post-deploy smoke test |
| `.github/workflows/` | `ci.yml`, `deploy.yml`, `security.yml` |
| `LICENSE`, `NOTICE`, `BRAND-LICENSE.md`, `THIRD_PARTY_NOTICES.md` | licensing — see below |

## Working on it

```bash
npm ci            # once
npm run dev       # http://localhost:8787, with the real headers applied
npm run check     # what CI runs: html-validate + link check
```

Rules the checks and headers enforce:

* **No inline `<script>` or `style="…"`.** The Content-Security-Policy blocks them.
  Styles go in `css/main.css`, behaviour in `js/main.js`.
* **CSS and JS links are version-stamped at deploy** (`scripts/stamp.mjs`), so browsers
  never mix a new page with an old stylesheet. Don't hand-edit the `?v=` stamps.
* **Files under `public/assets/` are cached for a year.** To change an image or
  font, give it a new file name and update the reference.
* Brand values (colors, sizes, rules) are **Locked** in the playbook itself:
  change them in `index.html` *and* `breakaway.css` / `breakaway.md` together.

Open a pull request; CI must pass; merging to `main` deploys.

## Rolling back

Revert the commit on `main` (the deploy runs again), or immediately:

```bash
npx wrangler deployments list
npx wrangler rollback            # back to the previous version
```

## First-time setup (once, by a mentor with admin on GitHub and Cloudflare)

1. **Create the repo** (public, in the org) and push:
   ```bash
   gh repo create Breakaway-3937/brand-playbook --public --source . --push \
     --description "Breakaway 3937 Brand Playbook"
   ```
2. **Cloudflare API token.** Cloudflare dashboard → My Profile → API Tokens →
   Create Token → template **Edit Cloudflare Workers**. Account resources: the
   team account only. Zone resources: `bh-stack.com` only. Create, and copy it
   once; it goes straight into step 3 and nowhere else.
3. **GitHub environment.** Repo → Settings → Environments → New environment
   `production` → Deployment branches and tags: *Selected branches* → `main`.
   Add the secret there (it is not shown when pasted):
   ```bash
   gh secret set CLOUDFLARE_API_TOKEN --env production --repo Breakaway-3937/brand-playbook
   ```
4. **Protect `main`.** Settings → Rules → Rulesets → New branch ruleset for the
   default branch: require a pull request, require status checks `check`
   (CI) and `secrets` (Security checks), block force pushes.
5. **Code security.** Settings → Code security: Dependabot alerts and security
   updates on; secret scanning and push protection on.
6. **DNS.** Make sure no record named `brand` exists in `bh-stack.com` (the
   deploy creates it, with its certificate, and fails if one is already there).
7. **First deploy.** Actions → Deploy → Run workflow. It ends with the smoke
   test against https://brand.bh-stack.com; green means live.
8. **Home mirror.** Check the Forgejo mirror lists `brand-playbook` after its
   next hourly run. If the mirror was set up repo-by-repo, add it there.

## License

Two licenses, on purpose:

* **Software** — `public/js/`, `scripts/`, `.github/` and the config files — is
  [Apache-2.0](LICENSE). See [`NOTICE`](NOTICE) for exactly which files.
* **Brand Material** — the Breakaway name, logos, design system, the playbook page,
  styles, `breakaway.css`, `breakaway.md`, images and all written content — is
  **all rights reserved**. See [`BRAND-LICENSE.md`](BRAND-LICENSE.md).
* **Fonts** — Chakra Petch and Roboto, under the SIL Open Font License 1.1. See
  [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

*FIRST*®, the *FIRST*® logo and *FIRST*® Robotics Competition are trademarks of For
Inspiration and Recognition of Science and Technology (*FIRST*).
