# Teshome — Executive Portfolio

An editorial, static portfolio for Teshome Awulachew Wondmneh, an educational leader, school director, and Biology educator.

> **Content status:** The biography, education, professional experience, leadership values, and portrait used here come from information supplied directly by Teshome. Awards, publications, social accounts, and measured institutional outcomes are not claimed without confirmation.

## Pages

Home, About, Career, Achievements, and Contact are the five main navigation pages. Supporting legacy content pages remain outside the main navigation while shared navigation, footer, theme, and centralized portfolio content are preserved.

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

## Update portfolio content

Update `js/content.js`. The homepage uses the provided portrait at `assets/images/teshome-portrait.png`. Thirteen individually described document images supplied by Teshome are presented on the Achievements page from `assets/certificates/`. The two Amharic certificates now include English translations grounded in the visible documents.

## Research verification

An online search was performed on 18 December 2026 for the exact name “Teshome Awulachew Wondmneh,” related school leadership terms, and the supplied school names. No reliable, identity-matched institutional profile, professional profile, interview, publication, or official record was found. Search results referring to other people or unrelated uses of “Awulachew” were excluded. Therefore, no online-discovered biographical facts have been added to the portfolio.

## Structure

```text
assets/images/    media assets
css/              tokens, global styles, layout, components, responsive rules
js/               content data and interaction modules
*.html            five main pages plus supporting legacy pages
```

## Deployment

The site is suitable for GitHub Pages or Cloudflare Pages. Set the canonical URL placeholder in each page's metadata and update `sitemap.xml` when the final domain is known.

## Development roadmap

1. Confirm the supplied biography, school role wording, qualifications, experience counts, and certificate date inconsistencies before publication.
2. Confirm permission to publish certificate previews containing seals or QR verification areas.
3. Add approved awards, publications, institutional outcomes, social links, and contact email only when their sources are available.
4. Add the final canonical URL, Open Graph image, favicon, `sitemap.xml`, and deployment-specific metadata.
5. Run the static QA checklist across desktop, tablet, and mobile viewports before publishing.

## Git commit plan

- `feat: establish shared executive portfolio design system`
- `feat: add eight independent portfolio pages`
- `feat: add accessible five-item direct navigation and responsive drawer`
- `feat: add theme persistence, gallery lightbox, and responsive drawer`
- `docs: add content replacement and deployment roadmap`

## Status

The static portfolio structure and interactions are complete. Content supplied directly by Teshome is treated as the primary source; online research did not produce a reliable identity-matched source to add.
