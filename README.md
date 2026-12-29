# Sumanth Gowda — Portfolio

A React/Vite portfolio with GSAP motion, static case study and note pages, a printable resume, and interactive engineering demos.

## Develop
```sh
npm ci
npm run dev
```

## Verify and build
```sh
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Set `CHROMIUM_PATH` to use a locally installed Chromium instead of the bundled browser. The production build prerenders the homepage, project detail pages, engineering notes and resume, so their content is available without JavaScript. Deploy the `dist` directory to a static host that serves directory index files.

Set `SITE_URL` to the final production origin for canonical URLs, absolute social images and a generated sitemap (e.g. `SITE_URL=https://your-domain.example npm run build`). Without it the build intentionally avoids guessing a canonical URL.

## Content
- Edit profile, skills, contact links, case studies and engineering notes in `src/data.js`.
- The professional case studies are public-safe summaries; illustrative mockups are not employer screenshots.
- The PDF resume is stored in `public/resume.pdf`; regenerate it after updating career content using the browser's print-to-PDF function on `/resume/`.
- The render lab counts committed React renders, not elapsed performance. The spring lab integrates a damped spring and honors reduced motion.
