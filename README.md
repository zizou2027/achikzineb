# عاشق زينب - النبيلة & البروفسورة / Achik Zineb - Noble & Professore

This is the personal website of Professore Achik Zineb, from Casablanca, Morocco. It is not a clinic, a company or a shop.

> "Noble" (النبيلة) and "Professore" (البروفسورة) are descriptive names for the site and its owner. They do not imply any official state accreditation. This is a personal self-employed project. It started as an investment project and was built by one person.

## Features

- Plain HTML, CSS and vanilla JS. No framework, no libraries, no external fonts and no images other than one small SVG icon.
- Arabic RTL by default. You can switch the language to Arabic, French or English, and the choice is saved in `localStorage`.
- Theme color and background switchers. Both choices are saved.
- Like, star, share and comment buttons on posts.
- A publish box with emoji buttons. The draft saves automatically, and published posts are stored on the device only.
- A service worker so the site works offline after the first visit.
- Responsive down to 240px. Sections are stacked in the same order on phone and computer. There are no tables.

## Project structure

```
public/            Everything that gets deployed
  index.html       Homepage
  privacy.html     Privacy policy
  terms.html       Terms
  report.html      Report form (saved locally)
  styles.css       All styles
  i18n.js          Translations (ar / fr / en)
  app.js           All interactions
  sw.js            Offline cache
  manifest.webmanifest, icon.svg, robots.txt, sitemap.xml
scripts/
  build.mjs        Build check (files, translations, no tables, size < 300 KB)
  serve.mjs        Tiny local server
vercel.json        Vercel config + security headers
```

## Local development

Requires Node 18 or newer. Nothing needs to be installed.

```bash
npm run dev     # http://localhost:3000
npm run build   # validates the site
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Set Framework Preset to **Other**. `vercel.json` already sets:
   - Build Command: `npm run build`
   - Output Directory: `public`
4. Click **Deploy**.
5. Optional: add a custom domain under Project > Settings > Domains. Then replace `https://achikzineb.vercel.app` with your domain in `public/robots.txt`, `public/sitemap.xml` and the `canonical` links in the HTML files.

You can also deploy with the CLI: `npx vercel` for a preview, then `npx vercel --prod`.

## Placeholders (ضع الكود هنا)

No real keys, ad codes, payment links, certificates or official claims are included. Fill these in yourself if you need them:

- `public/app.js` → `CONFIG.firebase`, `CONFIG.analytics`, `CONFIG.ads`
- `public/index.html` → `<!-- Analytics: ضع الكود هنا -->` and `<!-- إعلان / Ad slot: ضع الكود هنا -->`
- `public/report.html` → `<!-- Report backend: ضع الكود هنا -->`

Never commit secret keys to the repository. Use Vercel environment variables instead.

## Editing content

- Edit text in `public/i18n.js`. Each key has an `ar`, `fr` and `en` version.
- Add posts by copying an `<article class="card post">` block in `index.html`. Give it a unique `id` and `data-post`, and add matching keys to `i18n.js`.
- After changing files, bump `CACHE` in `public/sw.js` (for example `az-v2`) so returning visitors get the update.
