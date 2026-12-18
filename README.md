# Teshome — Educational Leadership Portfolio

This is my professional portfolio as an educational leader, school director, and Biology educator. I use it to share my learning journey, my approach to supporting students and teachers, and the values that guide my service to education and Ethiopia.

## What I want this portfolio to communicate

I believe students grow when they are encouraged to ask questions, work with confidence, and see a meaningful future ahead of them. I believe teachers do their best work when they are respected, supported, and able to exchange practical ideas. My role is to help build that kind of positive learning environment through clear communication, responsible administration, collaboration, and patient daily work.

Education is also my contribution to country development. I want my work to help young people become knowledgeable, responsible, capable, and ready to serve their communities. I approach challenges with a positive attitude and keep looking for practical ways to strengthen people and institutions.

## Pages

The main navigation contains exactly five pages:

- Home
- About
- Career
- Achievements
- Contact

Supporting legacy pages remain outside the main navigation so the original records are preserved without adding extra primary navigation items.

## Run locally

Serve the folder with any static server, for example:

```bash
npx serve .
```

Or use the included preview helper:

```bash
node preview-server.cjs
```

Then open `http://127.0.0.1:4173`.

## Content and records

The biography, education, experience, leadership values, portrait, and certificate images in this site come from information and records supplied for Teshome’s portfolio. The Achievements page presents thirteen described academic, training, and recognition records. The two Amharic certificates include English descriptions based on the visible documents.

I avoid claiming awards, publications, social accounts, measured institutional outcomes, or other details that do not have a supplied source. Where a contact method is not configured, the site does not invent one.

## Structure

```text
assets/images/         media assets
assets/certificates/   certificate and academic record images
css/                   global styles, layout, components, responsive rules
js/                    content data and interaction modules
*.html                 five main pages plus supporting legacy pages
dist/                  synchronized static production output
```

## Deployment

This is a static site prepared for the existing GitHub repository and its configured deployment. The `dist/` directory is kept synchronized with the source pages, styles, scripts, and assets.

## Quality checks

The site has been checked across mobile, tablet, laptop, and desktop viewport sizes. Navigation, active-page states, mobile drawer behavior, certificate image loading, contact links, form behavior, keyboard focus, and local asset references have been verified.
