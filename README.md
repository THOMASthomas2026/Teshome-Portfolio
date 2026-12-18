# Teshome — Executive Portfolio

An editorial, static portfolio for Teshome, a former director of DBU Temporary Boarding School.

> **Content status:** Personal details, dates, achievements, images, and contact values in this project are demonstration content until replaced with verified information.

## Pages

Home, About, Career, Achievements, Contributions, Gallery, Publications, and Contact are implemented as independent static pages with shared navigation, footer, theme, and centralized demo content.

## Run locally

Serve the folder with any static server, for example:

```bash
npx serve .
```

For the included local preview helper:

```bash
node preview-server.cjs
```

Then open `http://127.0.0.1:4173`.

Open `index.html` directly for a basic preview, though a local server is recommended for consistent asset loading.

## Replace demo content

Update `js/content.js`. Every record has a `demo` flag or `demoLabel` so unverified material remains visibly distinguishable. The homepage now uses the provided verified portrait at `assets/images/teshome-portrait.png`; remaining gallery media and achievement, contribution, and publication records stay marked as demonstration content until verified source material is supplied.

## Structure

```text
assets/images/    media assets
css/              tokens, global styles, layout, components, responsive rules
js/               content data and interaction modules
*.html            eight static pages
```

## Deployment

The site is suitable for GitHub Pages or Cloudflare Pages. Set the canonical URL placeholder in each page's metadata and update `sitemap.xml` when the final domain is known.

## Development roadmap

1. Replace all demo biography, career, achievement, contribution, publication, image, and contact values in `js/content.js`.
2. Add verified photographs and documents under `assets/` with matching alt text and captions.
3. Add the final canonical URL, Open Graph image, favicon, `sitemap.xml`, and deployment-specific metadata.
4. Run the static QA checklist across desktop, tablet, and mobile viewports before publishing.

## Git commit plan

- `feat: establish shared executive portfolio design system`
- `feat: add eight independent portfolio pages`
- `feat: add accessible five-item navigation and explore menu`
- `feat: add theme persistence, gallery lightbox, and responsive drawer`
- `docs: add content replacement and deployment roadmap`

## Status

The static portfolio structure and interactions are complete. Do not treat demonstration content as verified biography, professional history, achievements, contact details, or photography.
