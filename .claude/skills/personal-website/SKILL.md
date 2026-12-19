---
name: personal-website
description: Working rules and hard-won lessons for editing Richard Oentaryo's static personal site (GitHub Pages). Use for any change to index.html, assets/css/style.css or assets/js, including design, copy, positioning, mobile and light mode, performance, verification, and the branch, PR and merge flow.
---

# personal-website

Static site, no build step: `index.html`, `assets/css/style.css`, `assets/js/site.js`, `assets/js/models.js`. Live at oentaryorj.github.io/personal-website. Audience: recruiters and professionals. Target positioning: forward deployed data science lead, embedded with the business.

## Hard rules

- **Never invent facts.** Use only what is already on the page, or what the user supplies, or public sources you can cite. Unverified and left as is: h-index "20+", "9-figure economic value" (the user chose to keep it), the Singapore location chip.
- **Privacy.** Never put the user's private email on the page or in any outside request. Contact is LinkedIn only.
- **Palette.** Pure black dark mode, one blue accent (`#2997ff` dark, `#0066cc` light, `#0071e3` for the light-mode button). No orange, green, purple or pink.
- **Motion.** Fast and smooth. No scroll-jacking, no animation overlapping text, no blur filters on reveals. Honour `prefers-reduced-motion`.
- **Deploy copies only `index.html` and `assets/`** (`.github/workflows/deploy.yml`). Anything else in the repo never ships. Do not add `robots.txt` or `sitemap.xml` at the root without also editing the workflow.

## Design tokens in force

- Type scale: 12 / 14 / 17 / 21 / 28 / 44 / 56px and up. Only weights 400 and 600. Geist (self-hosted, preloaded) for text, system mono for small uppercase labels.
- Body 17px. Nothing below 12px. Large reading blocks at 28px were judged too big: keep paragraphs at body size.
- Every section is a full-bleed tile with 12px of page between tiles, alternating `#161617` and `#000` (light: `#f5f5f7` and `#fff`). The contact section stays dark in both modes.
- Mobile: 44px minimum tap targets, labels at least 12px, portrait centred above the name.
- Light mode is a `prefers-color-scheme: light` block. There is deliberately no theme toggle (system setting wins, per Apple HIG).

## CSS pitfalls (learned the hard way)

- `style.css` has stacked override blocks; **later wins, and some use `!important`**. Append overrides at the end and check computed values, do not trust the first rule you find.
- Full-bleed tiles need `box-shadow: 0 0 0 100vmax var(--t)` plus `clip-path: inset(0 -100vmax)`. A plain background inside `main` (max 1184px) leaves black strips at the sides. Add `html { overflow-x: clip }` or the shadow causes a few px of sideways scroll.
- Banding uses `nth-of-type`: adding or removing a section flips which tiles are grey. Recheck alternation after any section change.
- Contact matrix on mobile: SVG anchored bottom, `width: 82vw`, token labels hidden, mask fade at the top. Check it clears the links row and the footer at 375px.
- `text-wrap: balance` on headings, `tabular-nums` on stats and citation counts.

## Verification playbook (browser preview, server `site` in `.claude/launch.json`, port 8080)

1. Browser caches CSS/JS hard: `fetch(url, {cache:'reload'})` then reload.
2. The page has smooth scroll: set `document.documentElement.style.scrollBehavior='auto'` before measuring. Reveal elements (`[data-in]`) only appear when scrolled through, so scroll the whole page slowly before screenshots. A jump scroll skips them.
3. Test mobile with `resize_window` preset mobile (375x812) and also check light mode with `colorScheme: light`. **Always reset** to `desktop` and `dark` afterwards.
4. After scrolling position restores on reload, scroll to 0 and wait before screenshotting the hero.
5. Checks worth running every time: horizontal overflow (`scrollWidth - clientWidth`), tap targets under 43px, text contrast in both modes (gradient-filled text and buttons give false positives), console errors (the old Google 429 is stale noise).
6. **Refactor safety net:** load the old stylesheet as `old.css`, swap the `<link>` href in the page, snapshot `getComputedStyle` of every element under old and new CSS, and diff. Only time-driven animations (matrix opacity) should differ. Delete `old.css` afterwards.

## Content rules

- Hero eyebrow and title carry "forward deployed data science lead"; the job title line stays the true title: Head of AI/ML Solutions for Retail Product, DBS Bank.
- Selected publications are ranked by citations from OpenAlex (author id A5030728190), last fifteen years, 8 papers. Google Scholar blocks automation with a CAPTCHA: do not bypass it. The page says counts are OpenAlex.
- The JMLR paper is "Detecting Click Fraud in Online Advertising: A Data Mining Approach" (2014, first author), verified by the user.
- "What I do at DBS" is labelled rows at body size, not paragraphs.
- Open gaps only the user can fill: real case studies (problem, what was built, number that moved), recent publications after 2019, verified h-index, evidence for "technical pre-sales" and "executive communication".

## Git flow

- Never push straight to `master`. Branch from a freshly fetched `origin/master`, one topic per branch.
- PRs are **squash-merged** (`gh pr merge N --squash --subject ... --body ...`). The commit trailer is `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`; PR bodies end with the Claude Code line.
- If an earlier PR changed the same file and the next one conflicts, merge `origin/master` into the branch and keep both sides (CSS appended at the end by both is the usual case). **No force-push** unless the user asks.
- `git branch --merged` misses squash merges. Judge a branch merged by its PR state (`gh pr list --state merged`), then delete local and remote. Keep branches with open PRs and `backup/*` branches that hold unsquashed history.
- Untracked local items (`.omc/`, `graphify-out/`, `preview/`) are never committed.

## Tooling traps

- A prompt containing the word "autopilot" makes a hook start an unattended autopilot run, and the git guardrail then blocks `git push`. Do not bypass it: pause that run with the OMC cancel flow (`state_write` autopilot `active=false` for this session), then push. Say so to the user.
- If a browser JS call is rejected when batched with a file edit, re-issue it alone.
- macOS `sed -i` needs an empty backup argument (`sed -i ''`), and combining several expressions failed once: use `python3` for multi-line or multi-pattern replaces.

## Before opening a PR

Overflow 0 at 375 and 1440, tap targets pass, both colour schemes looked at, no console errors, `node --check assets/js/site.js`, JSON-LD still parses, README matches reality.
