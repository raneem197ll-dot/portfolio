# NASJ (نَسْج) — project context for Replit Agent

## What this is
A front-end demo of NASJ (نَسْج), a multi-role skills development, assessment, evidence verification and talent discovery platform. One integrated app with five role experiences and a demo role switcher (no real authentication). All people, universities and companies in the data are fictional.

Core journey: DISCOVER → LEARN → PRACTICE → GET EVALUATED → VERIFY → GET DISCOVERED.
Core rule: a skill is not simply claimed. It is demonstrated, assessed on clear criteria, and backed by evidence.

## Languages and direction
- **Landing first screen (`#hero`, the weave) is English, LTR.** Headlines: Instrument Serif with violet italic accents, text: Geist, labels: Geist Mono.
- **Everything after it is Arabic, RTL**: on the landing it lives inside `.ar-zone` (from "المواهب في كل مكان" down), plus `#join` and the whole app.
- Arabic type: **Reem Kufi** for headings, numbers and the logotype; **Noto Kufi Arabic** for text and UI. Small section titles use the text font.
- `setDoc(lang, dir)` in `js/intro.js` switches `<html lang dir>` between the landing and the app.
- In RTL views use logical Tailwind classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `border-s`). `I()` mirrors arrow/chevron icons automatically.
- Numbers with symbols (`+12`, `83%`) sit in `<span dir="ltr">` so they never flip.

## Brand (from the نسج identity boards + the عضد night palette)
- Logo: woven "N" mark (`svg.logo-mark` with `.lm-a` teal ribbons, `.lm-b` violet diagonal, `.lm-gap` cut-outs), wordmark «نَسْج | NASJ», tagline «المعرفة والمهارة… إلى فرصة حقيقية».
- Palette tokens in `src/styles.css`: `--bg #0B0F1A`, `--surface #141A2B`, primary violet `--gold #C084FC` (name kept for compatibility) with `--grad` (#7C3AED → #C026D3) on buttons, `--teal #2DD4BF`, `--sun #F6C453` (the soft yellow on «مما تظنين»), `--amber #FBBF24`, `--rose #F472B6`, `--sky #38BDF8`, `--orange #FB923C`, `--navy #202B3C`, soft silver text `#B8C1CC`.
- Verification colours: declared `#98A3BA`, assessed teal, evaluated rose, verified violet `#C084FC`. Primary buttons, active chips and active segmented tabs use the violet→fuchsia gradient.
- Charts: `PAL` in `js/core.js` is the fixed categorical order (violet, teal, sun, pink, sky, orange). `hbars` colours each row, bar charts take `tone: 'violet' | 'teal' | 'sun'` and highlight one bar in a contrasting tone, the heatmap uses `heatColor()` (deep violet → pink → yellow), stat tiles get a colour from `PAL` automatically.

## Stack (keep it this way unless asked)
- Plain HTML + vanilla JavaScript (no framework, no bundler). Scripts are classic `<script>` tags that share globals, loaded in order.
- Tailwind CSS 3.4 compiled by the CLI from `src/styles.css` into `css/styles.css` (committed, so the site also works without a build).
- GSAP 3.12.5 + ScrollTrigger, Three.js r128, Lucide icons 0.460.0, all from CDN with pinned versions in `index.html`.
- Fonts: Bricolage Grotesque (display), Geist (body), Geist Mono (numbers/labels), Reem Kufi (Arabic logotype).

## Run
- `npm install && npm run dev` → builds CSS and serves on port 3000.
- `npm run watch:css` in a second shell while editing classes.
- Deploy: static, `npm run build` copies `index.html`, `css/`, `js/` into `dist/`.

## File map
| File | Purpose |
|---|---|
| `index.html` | Landing markup (3D intro + sections), app shell (sidebar, top bar, role mega-menu), overlay/toast/tooltip containers |
| `src/styles.css` | Design tokens (`:root`) + component classes (`.card`, `.btn`, `.chip`, `.st`, `.seal`, `.seg`, `.toggle`, `.tbl`, `.mega`, `.node`…). Tailwind utilities load last so they can override. |
| `js/data.js` | All demo data: `PEOPLE`, `ROLES`, `NAV`, `STATES`, `SKILLS`, `PATHS`, `CHALLENGES`, `HACKS`, `PROJECTS`, `QUEUE`, `CANDIDATES`, `REQUIREMENTS`, `INSIGHTS`, `SESSIONS`, `ACTIVITIES`, `TEAM_PROJECT`, `VOLUNTEER`, `PULSE` |
| `js/core.js` | Helpers (`$`, `esc`, `I()` icon, `av()`, `stChip()`, `seal()`, `head()`, `stat()`), state `S`, sound `SFX` (Web Audio, no files), modal/drawer/toast/tooltip, SVG charts (`chart('line'|'bars', cfg)`, `spark`, `ring`, `hbars`), shell + mega menu, hash router, delegated actions |
| `js/intro.js` (also `#join` account-type screen) | Landing (English): `Net` = 3D hero where skill nodes link to evidence cards and a gold Verified seal pops on each match (pointer pulls lines, click connects); `Weave` = pinned scroll story where loose threads weave into fabric; role bento and verification ladder; `showLanding` / `showApp` |
| `js/views-student.js` | Student role (nav grouped): motivational overview, colourful skill cards, Learning Path Engine, assessments, challenges, hackathons + individual contribution page, clubs, volunteering, mentorship, projects, Skill Passport, public portfolio, community with composer, profile with cover and tabs, opportunities matched to the passport, messages |
| `js/views-roles.js` | Professor (evaluation interface with rubric), Company (requirements, challenge builder wizard, submissions, talent discovery, compare, shortlist, contact), Professional (insights, mentorship slots, reviews, path contributions, profile), Club (activities, team projects, record contributions), shared Market Pulse |
| `js/main.js` | Boot |

## Conventions
- **Routing:** `location.hash = '#<role>-<page>[-<arg>]'`, e.g. `#student-passport`, `#student-hack-mizan`, `#professor-evaluate-q1`, `#company-builder`. Empty or `#home` shows the landing. A view is `VIEWS.<role>.<page> = (arg) => htmlString`. Shared views live in `VIEWS.shared`.
- **Interactions:** never bind listeners per element. Add `data-act="name"` to a button and define `ACT.name = (el, event) => {}`. `data-go="role-page"` navigates. Forms use `data-form="name"` with `FORMS.name = form => {}` (submit is prevented globally).
- **Re-render:** mutate `S` then call `rerender()` (keeps scroll) or `buildShell()` when nav counts change.
- **Charts:** call `chart('line', {labels, series:[{name, vals, color, dash}], h, min, max})` or `chart('bars', {labels, vals, unit, h})` inside a view; they draw at real width after render with hover tooltips.
- **Icons:** `I('lucide-name', 'classes')`; `icons()` runs after every render.
- **Motion:** elements with `data-rv` animate in on render; numbers with `data-count` count up. Respect `RM` (prefers-reduced-motion).
- **Sound:** `SFX.play('tap'|'hover'|'open'|'success'|'toggle')`. A toggle lives in the top bar.

## Verification model (do not break)
States in order: `declared` → `assessed` → `evaluated` → `verified`.
Verified only when all four are true (see `criteria()` in `views-student.js`):
1. practical assessment completed, 2. score ≥ 70, 3. reviewed by a qualified evaluator, 4. evidence from ≥ 2 independent sources (evaluator reviews do not count as a source).
Participation certificates are stored with `excluded: true` and never count toward verification.

## Cross-role demo flows (state is shared in memory, resets on reload)
- Student → Learning Paths → "Simulate final assessment" → Graphic Design becomes Verified in the passport and in Company → Talent.
- Professor → Evaluation Queue → score rubric + feedback → submit → Reem's passport gains a professor evaluation.
- Company → Challenge builder → publish → appears in Student → Practical Challenges.
- Club → Record Contributions → Reem's skills gain a pending "Documented responsibility" record.

## Navigation and ease of use
- Sidebar groups (student) fit a 900px-high screen; the active page is highlighted with a violet bar and scrolled into view.
- **Quick search**: `Ctrl K` / `⌘K` / `/` or the «بحث سريع» button opens a page/feature finder (`openPalette()` in `js/core.js`) with arrow keys and Enter.
- **Phones**: a bottom bar (`#botNav`) with four key pages per role plus «المزيد» (opens the drawer). Main content has extra bottom padding on phones so nothing hides behind it.
- Tabs: profile tabs are a real `role="tablist"` with icons and counts; filters show counts; left/right arrow keys move between tabs and segmented options.
- `.grid > * { min-width: 0 }` keeps wide tables and the heatmap inside their own scrollers on phones (no sideways page scroll).

## Design rules
Night-navy minimalism, violet primary with teal and soft yellow support, colourful data (never one flat colour for a chart), four verification colours, generous whitespace, mobile-first. Motion is slow and soft (`cubic-bezier(.22,1,.36,1)`), never noisy. Keep copy short and specific; no lorem ipsum.

## Good next steps
An English toggle for the app, real auth + database (e.g. Replit DB or Postgres) replacing `data.js`, file uploads for evidence, PDF export of the Skill Passport.
