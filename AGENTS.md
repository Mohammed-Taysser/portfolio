# AGENTS.md

The single guide for anyone, human or AI agent, who changes this portfolio.

## Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build` (runs `tsc && vite build`)
- **Lint:** `npm run lint` (ESLint, zero warnings policy)
- **Preview prod build:** `npm run preview`
- **Deploy:** `npm run deploy` (builds then deploys to GitHub Pages via gh-pages)

There are no tests in this project. GitHub runs lint and build on every push (`.github/workflows/ci.yml`).

## Architecture

Single-page portfolio application built with **React 18 + TypeScript + Vite**. Styled with **SCSS + Bootstrap 5**. No routing library — navigation uses Bootstrap scroll-spy with anchor links to section IDs (`#home`, `#about`, `#skills`, etc.).

`src/core/App.tsx` renders the navbar, hero and footer. Everything between them is in `src/core/Sections.tsx`, which loads as a separate file so the first screen stays fast.

### Key directories

- `src/core/` — App entry point, TypeScript type declarations (`vite-env.d.ts` holds all shared interfaces)
- `src/components/` — React components (one per section: Projects, Skills, Feed, Contact, etc.)
- `src/layout/` — Page structure: Navbar, Header (hero), Footer
- `src/constants/` — **All content lives here as hardcoded TypeScript** — projects, articles, skills, nav items, config URLs
- `src/context/theme.tsx` — Dark/light mode via React Context
- `src/assets/scss/` — SCSS organized into `helpers/` (variables, dark mode, keyframes, utilities) and `layout/` (component styles)
- `src/assets/images/` — WebP images for projects and blog posts

### Content management

There is no CMS or markdown — all content is defined in `src/constants/`:
- `projects.ts` — Project cards, each with one MixItUp filter by project type
- `feeds.ts` — Blog articles linking to external platforms (Dev.to, Medium)
- `index.ts` — Skills list with react-icons components, organized by variant (frontend/backend/tool)
- `config.ts` — GitHub, LinkedIn URLs, contact email
- `about.ts` — Skill groups listed in the About section
- `qualifications.ts` — Experience, work projects by client, education, and certificates
- `galleries.ts` — Screenshots shown in the project gallery

### Key libraries & patterns

- **MixItUp** for project filtering (initialized via ref in `Projects.tsx`)
- **Embla** for every carousel (project gallery and blog row). Do not add another carousel library or a custom one
- **AOS** for scroll animations (initialized in `Sections.tsx`). Do not use it in the hero, because it delays the first screen
- **EmailJS** for contact form submissions — requires env vars: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_TEMPLATE_ID`
- **Typewriter Effect** in the hero section
- Icons come from **react-icons** — skill icons are stored as `{ name: Component, props: {...} }` in constants

### Styling conventions

- Bootstrap 5 comes prebuilt from npm (imported in `src/core/App.tsx`, before `style.scss`) and is used for grid, utilities, tooltips, and the gallery modal
- Primary accent color and all its shades live in `helpers/_variables.scss`
- Dark mode toggles CSS variables (`--text-color`, `--bg-color`) via classes
- Fonts: Ubuntu (main), IBM Plex Sans Arabic (Arabic text), Lavishly Yours (cursive accent), all from Google Fonts. Do not commit font files without a licence that allows it

### Deployment

- Deployed to GitHub Pages at `https://mohammed-taysser.github.io/portfolio`
- Vite base path is `/portfolio` (configured in `vite.config.ts`)
- PWA-ready with `manifest.json` in public folder

## Style rules

### Colour

- The brand colour is set once, as `$aurora-color` in `helpers/_variables.scss`. Every other green is worked out from it there. Never write a green hex value in another SCSS file; use the variable, or add a new shade next to the others.

| Variable | Use |
|---|---|
| `$aurora-color` | Borders, tints, shapes and other decoration |
| `$aurora-readable` | Text and filled buttons, through `var(--aurora-text)` and `var(--aurora-fill)`. In dark mode the text uses `$aurora-color`. The owner chose this shade, so do not darken it |
| `$aurora-strong` | Hover and focus |
| `$aurora-deep` | Pressed state, and text on a green tint |
| `$aurora-ink` | Overlays and shadows |
| `$aurora-light` | Active text in dark mode |
| `$aurora-pale` | Small text on a green panel |

- These cannot read a Sass variable, so update them by hand if the brand colour changes: `theme-color` in `index.html`, `public/manifest.json`, `contact-us-bg.svg`, the illustrations in `ColorIcons.tsx` and `DeskArt.tsx`, and the share image.
- Never use near-black for icons or inactive controls. Inactive text is slate: `#5b6673` in light mode, `#b4bec9` in dark mode.
- Every new style needs a `body.dark` version. Dark surfaces are `#161b22` with a `#30363d` border, on a `#0d1117` page.
- Text needs a contrast ratio of at least 4.5:1. The brand greens are the one exception, so use them for headings, links and buttons, not for paragraphs.

### Coloured icons

The house icon style is a small, friendly, two-tone SVG. All of them live in `src/components/ColorIcons.tsx`.

- Draw on a `0 0 32 32` viewBox, spread `SVG_PROPS`, and show at 34px.
- Use flat fills with rounded corners. No gradients, shadows or black outlines.
- Give each icon one hue in a light and a dark tone, plus at most one accent:

| Hue | Light | Dark |
|---|---|---|
| Green | `#34d3a2` | `#0e9f76` |
| Orange | `#f0a24b` | `#d97a2b` |
| Yellow | `#ffd980` | `#f5b83d` |
| Indigo | `#7d90f5` | `#4a5fd0` |
| Pink | `#f2809c` | `#e0567a` |
| Blue | `#a9e0fb` | `#4db7f0` |

- Neighbouring icons should have different hues.
- Use them for tabs, categories, contact details and social links. Place them on white, a very light tint, or a dark surface. On the green contact panel, icons are white `#fff` and mint `#9be8cd` with a yellow `#ffd15c` accent.
- Keep `react-icons` for small inline marks (dates, places, arrows, close buttons) and for technology logos.

### Tabs

- Main tabs use `.tab-panel` with `.tab-segment` buttons (`_tabs.scss`): coloured icon, label, and an optional count. Set `aria-pressed` on the buttons; it also drives the active style.
- Second-level tabs use the lighter `.filter-buttons-container` with `.bg-underline`. Never stack two panels.
- Labels are one or two plain words, and the panel stays on one row from 576px up. With five or more tabs, add `.tab-panel-wide`, which also keeps one row on phones.

### Buttons, cards and images

- `.bubbly-btn` is the primary button: 12px radius and wide side padding. Its bubbles play on hover; add `is-live` to keep them playing on the one main action (Download CV). Do not make a second primary style.
- Cards have a 12px radius, a thin border and a soft shadow.
- Do not permanently cover a project image with text. A hint on hover or focus is fine. The screenshot count is a small white chip in the top corner.

### Project covers

A cover is a small poster for the project, not a plain screenshot. Every project gets its own layout, so two neighbours never look alike.

- Size: 1200x909 WebP (4:3), under about 130 kB, saved as `src/assets/images/projects/bg-project-<name>.webp`.
- Font: IBM Plex Sans, or IBM Plex Sans Arabic for Arabic products, which read right to left.
- Text: the project name, a short tag that says what it is, and a headline of at most eight words with one phrase in the accent colour. The headline must be true and still readable on a phone.
- Colour: take the background and accent from the project's own brand. Look for it in the code (theme files, email templates, logo) and do not guess.
- Tell the visitor what the product does for its users. Do not put technologies, services, APIs or architecture on a cover; the icons under the card already show the stack.
- Pictures: real screens of the project, in a browser frame, a phone frame or a terminal. Use demo data only. No login pages, prices, personal pages or real customer data.
- Keep the top right corner empty when the project has a gallery, because the screenshot count sits there.
- Pick a layout that says something about the project:

| Layout | Used by |
|---|---|
| Headline over two tilted app windows | Daftr |
| Browser window with a phone in front | Golds GYM |
| Fan of three windows | PaperCuts |
| Diagonal split with a full-height photo | Driller |
| Half light, half dark | Tline |
| Window rising from a circle | Mongizz |
| Tilted 3D grid of screens | NFT |
| Three glowing panels | SADAT.VIP |
| Notebook paper with pinned pages | officehut |
| Brand shapes behind a centred window | ShiftSwap |
| Blurred photo with a floating window | Shuhna |
| Two phones with a hand-drawn line | Shaghafna |
| City map with a route and fare offers | masr3 |
| Orbit rings with avatars | Circle |
| Terminal with file labels | Tube-Info |

When covers in the share image change, rebuild `public/og-image.jpg` (1200x630) too.

### Responsive and accessible

- Check 320, 375, 768, 992 and 1440px in both themes. The page must never scroll sideways.
- Use real buttons and links, with a visible `:focus-visible` ring.
- Respect `prefers-reduced-motion` for new decorative motion.

### SCSS

- Start each partial that uses `$aurora-color` with `@use '../helpers/variables' as *;`.
- Do not use `@import`, `darken()` or `lighten()`. Write the hex value or use `color.adjust()`.
- Bootstrap comes prebuilt from npm. Override its `--bs-*` CSS variables, not its Sass variables.

## Content rules

### Tone

The readers are people: recruiters, engineers and clients. Write the way Mohammed would explain it to one of them in a chat. If a sentence sounds like an AI wrote it, rewrite it. This covers the site, the README, issue comments and commit messages.

- Use short, plain sentences and everyday words. In "About" and the hero, write in the first person ("I built", "I work on").
- Say the concrete thing. "Made the data grid faster" is better than "optimised performance".
- Do not use dashes to join sentences, the "it's not X, it's Y" pattern, or three nice-sounding words in a row.
- Avoid filler words: seamless, robust, comprehensive, sophisticated, cutting-edge, intuitive, full-featured, leverage, empower, elevate, passionate, solution.
- Do not praise the work. Describe what it does and let the reader judge.
- Never invent a fact, a number or a feature to make a sentence sound better.
- Read it aloud. If nobody would say it, change it.

| Do not write | Write |
|---|---|
| Comprehensive admin dashboard with data visualization | Admin dashboard with charts |
| Developed a POS solution to manage invoicing | Point-of-sale app with invoices |
| Leveraged Kafka for seamless notifications | Used Kafka to send the notifications |

### Projects and jobs

- Before you read another project to describe it here, check that the local copy is up to date:
  1. Run `git fetch`, then compare with the remote: `git status -sb` and `git log HEAD..@{u} --oneline`.
  2. If it is behind and has no local changes, run `git pull --ff-only`. If it has local changes or has diverged, leave it alone, say so, and read the remote version instead (`git show @{u}:path`).
  3. Read the latest commits, not only the README, and look for the project's own colours, logo and screens before you draw a cover.
- Give each project in `src/constants/projects.ts` exactly one `filter`, by what it is and not by its technology. Technologies go in `tags`.
  - `business-project`: systems that companies run on
  - `app-project`: interactive apps with their own data or accounts
  - `website-project`: marketing and content sites
  - `package-project`: npm packages
- For an article, use its own cover, its real publish date, and one or two sentences taken from the article itself. Do not rewrite them.
- Order projects and experience newest first.
- Work for a company goes in the Qualifications projects tab. It also goes in My Projects only if the public can open it.
- Add a `gallery` only when visitors cannot try the project live. Use demo data, never real customer data or internal company screens.
- Keep each job to one or two sentences. Say "built" only for work the owner did, and "contributed to" for team work. No company secrets.

## Before finishing

- Run `npm run lint` and `npm run build`. Both must pass with no warnings from our own code.
- Add a line to `CHANGELOG.md`.
