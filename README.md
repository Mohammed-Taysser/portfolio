<div align="center">

# Mohammed Taysser

**Full-stack developer building web platforms with React, Next.js, Node.js, NestJS and TypeScript.**

This is the source of my portfolio: a single-page site with my work, experience and writing.

[**Visit the live site**](https://mohammed-taysser.github.io/portfolio/) · [Run it locally](#getting-started) · [Make it yours](#make-it-yours) · [Contact](#contact)

![React 18](https://img.shields.io/badge/React-18-12b886) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-12b886) ![Vite 6](https://img.shields.io/badge/Vite-6-12b886)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/images/readme/hero-dark.webp">
  <img src="assets/images/readme/hero-light.webp" alt="Portfolio home screen with the heading “Hi, I'm Mohammed Taysser, Full-Stack Developer” beside a portrait photo" width="900">
</picture>

</div>

## What you will find on the site

- **About:** a short introduction, with the core stack shown as orbiting icons.
- **Experience:** a timeline of roles and promotions, work projects grouped by company, plus education and certificates with links to the credentials.
- **Projects:** business systems, apps, websites and npm packages, filtered by type. Cards link to the live site, and to the source where it is public. Some also open a screenshot gallery.
- **Contact:** direct details and a form that sends email without leaving the page.
- **Blogs:** a carousel of articles published on Dev.to and Medium.

The menu also has a light and dark theme switch and a CV download.

<table>
  <tr>
    <td width="73%"><img src="assets/images/readme/projects-dark.webp" alt="Projects section in dark mode, with type filters and three project cards"></td>
    <td width="27%" rowspan="2"><img src="assets/images/readme/phone-experience.webp" alt="Experience timeline on a phone, with tabs for experience, projects, education and certificates"></td>
  </tr>
  <tr>
    <td><img src="assets/images/readme/project-gallery.webp" alt="Screenshot gallery for the Circle project, with a caption, arrows and thumbnails"></td>
  </tr>
</table>

## Tech stack

| Area | Tools | Why |
|---|---|---|
| App | React 18, TypeScript, Vite | All content is typed, so a wrong project type or unknown skill fails the build. |
| Styling | Bootstrap 5, Sass | Bootstrap covers the grid, scroll-spy, tooltips and modal. Sass modules hold the custom design. |
| Interaction | MixItUp, Embla, AOS, Typewriter Effect | Animated project filters, touch-friendly carousels, scroll reveals and the typed role in the hero. |
| Icons | react-icons, custom SVG components | Technology logos come from the library. The coloured icons and small illustrations are drawn in code. |
| Services | EmailJS, Google Analytics 4 | The contact form works from a static site, with no backend to run. |
| Hosting | GitHub Pages | One command builds and publishes the site. |

There is no router, CMS or database: the site is one page, and its content lives in TypeScript files.

## Getting started

You need **Node.js 20.19+, 22.13+ or 24+**, and Yarn 1 or npm.

```bash
git clone https://github.com/Mohammed-Taysser/portfolio.git
cd portfolio
yarn install            # or: npm install
cp .env.example .env    # optional, see below
yarn dev                # or: npm run dev
```

Then open <http://localhost:5173/portfolio/>. The `/portfolio` path matters, because it is the base path of the site.

### Environment variables

The site runs without any of these. Only the contact form and analytics depend on them.

| Variable | Used for | Without it |
|---|---|---|
| `VITE_EMAILJS_SERVICE_ID` | The EmailJS service that sends the message | The form shows an error with the email address to use instead. |
| `VITE_EMAILJS_TEMPLATE_ID` | The EmailJS template for the message | Same as above. |
| `VITE_EMAILJS_PUBLIC_KEY` | Your EmailJS public key | Same as above. |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 | Analytics is not loaded at all. |

The EmailJS template receives `from_name`, `to_name`, `email`, `phone`, `subject`, `message` and `source`.

Vite puts these values in the public bundle at build time, so never store a secret in a `VITE_` variable.

### Scripts

| Command | What it does |
|---|---|
| `yarn dev` | Starts the development server |
| `yarn lint` | Runs ESLint and fails on any warning |
| `yarn build` | Type-checks, then builds to `dist/` |
| `yarn preview` | Serves the production build locally |
| `yarn deploy` | Builds, then pushes `dist/` to the `gh-pages` branch |

`yarn deploy` uses the `.env` on your machine and needs push access to the repository.

## Project structure

```text
src/
├── core/         App entry point and shared types
├── layout/       Navbar, hero and footer
├── components/   Page sections and their parts
├── constants/    Most content: projects, experience, skills, articles, links
├── context/      Light and dark theme
└── assets/       Images and Sass
public/           Icons, web manifest, share image, sitemap and robots.txt
```

[AGENTS.md](AGENTS.md) is the full guide to the design system, content rules and conventions. [CHANGELOG.md](CHANGELOG.md) lists what changed and when.

## Make it yours

Most edits need no component changes. Start with these files:

| To change | Edit |
|---|---|
| Links, email and CV | [`src/constants/config.ts`](src/constants/config.ts) |
| Projects and their filters | [`src/constants/projects.ts`](src/constants/projects.ts) |
| Screenshot galleries | [`src/constants/galleries.ts`](src/constants/galleries.ts) |
| Experience, education, certificates and work projects | [`src/constants/qualifications.ts`](src/constants/qualifications.ts) |
| Skills | [`src/constants/index.ts`](src/constants/index.ts), and the `ProjectTags` type in [`src/core/vite-env.d.ts`](src/core/vite-env.d.ts) |
| Skills shown in the orbit | [`src/components/SkillsOrbit.tsx`](src/components/SkillsOrbit.tsx) |
| Articles | [`src/constants/feeds.ts`](src/constants/feeds.ts) |
| Name, titles and introduction | [`src/layout/Header.tsx`](src/layout/Header.tsx), [`src/components/AboutMe.tsx`](src/components/AboutMe.tsx), [`src/constants/about.ts`](src/constants/about.ts), [`src/layout/Footer.tsx`](src/layout/Footer.tsx) |
| Phone, address and form recipient name | [`src/components/Contact.tsx`](src/components/Contact.tsx) |
| Photo, logos, covers and screenshots | [`src/assets/images/`](src/assets/images) |
| Brand colour | [`src/assets/scss/helpers/_variables.scss`](src/assets/scss/helpers/_variables.scss). Every shade is worked out from one value. |

Before you publish your own copy:

1. Set `base` in [`vite.config.ts`](vite.config.ts) to `/your-repo-name`, or `/` for a root domain.
2. Update the title, description and URLs in [`index.html`](index.html), and the files in [`public/`](public).
3. Replace my photo, CV, project images and text with your own.

## Engineering notes

**Accessibility**

- With reduced motion turned on, scroll reveals, carousel autoplay and the typed hero text are off, and looping CSS animations stop.
- The article carousel pauses while you hover over it or tab to a link inside it.
- The gallery works with the arrow keys and Escape, announces each caption, and returns focus to the card that opened it.
- The brand green is too light for small text, so filled buttons, and green text in light mode, use a darker shade.
- Tabs and filters are real buttons that expose their pressed state. Form fields have visible labels, and icon-only links have accessible names.
- On small screens, Escape closes the menu and returns focus to its button.

**Performance**

- Project covers, article images and screenshots are WebP. Covers and article images load lazily, and gallery screenshots are not requested until a visitor opens a gallery.
- EmailJS is loaded only when someone sends a message, so it is not part of the first download.
- Fonts come from Google Fonts with `display=swap`, so text stays readable while they load, and the Arabic files download only when the page shows Arabic text.

**Responsive design**

- Checked at 320, 375, 768, 992 and 1440 px in both themes, with no sideways scrolling.
- The skills orbit, tabs and navigation change layout on small screens, and the gallery becomes full screen.

**Theme**

- The first visit follows the system setting. The visitor's choice is saved in the browser and restored on the next visit, before the first paint. If storage is blocked, the site still works.

## Contact

I am happy to talk about a project or a role.

[Email](mailto:mohamedtaysser983@gmail.com) · [LinkedIn](https://www.linkedin.com/in/mohammed-taysser) · [GitHub](https://github.com/mohammed-Taysser) · [Portfolio](https://mohammed-taysser.github.io/portfolio/)

Found a bug? [Open an issue](https://github.com/Mohammed-Taysser/portfolio/issues).

## License

[MIT](LICENSE) © [Mohammed Taysser](https://github.com/mohammed-Taysser)
