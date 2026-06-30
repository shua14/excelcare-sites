# Excelcare Sites

Reusable Astro template for Excelcare location websites. Each site uses **Wayne's page structure** with **Norwood's visual design** (navy/coral palette, Outfit/Poppins typography, pill buttons, sticky header).

## Quick start

```bash
cd ~/repos/excelcare-sites
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321)

## Build for production

```bash
npm run build
npm run preview
```

Static output is in `dist/`.

## Adding a new location

1. **Copy content file:** Duplicate `src/content/wayne.json` → `src/content/{location}.json`
2. **Update site config:** Edit `src/site.config.ts` (name, phone, address, asset path, Apploi URL, social links)
3. **Add images:** Place assets in `public/sites/{location}/`
4. **Point content loader:** Update `src/lib/content.ts` to import the new JSON (or add a `SITE` env var)
5. **Build and deploy** the `dist/` folder

## Project structure

| Path | Purpose |
|------|---------|
| `src/content/wayne.json` | All page copy, nav, outbreak plan text |
| `src/site.config.ts` | Location-specific contact info, URLs, passwords |
| `src/styles/norwood-theme.css` | Shared design tokens |
| `src/components/` | Reusable Norwood-styled UI sections |
| `public/sites/wayne/` | Location images |

## Pages (Wayne structure)

- `/` — Homepage
- `/about-us/` — About
- `/services/` — Services
- `/join-our-team/` — Careers (Apploi embed)
- `/news-and-reviews/` — Calendar, social, reviews
- `/contact-us/` — Contact form
- `/outbreak-plan/` — Outbreak plan document
- `/covid-19-updates/` — Password-gated updates

## COVID password

Default password is set in `src/site.config.ts` (`covidPassword`). Change before deploying.

## Contact form

Update `formAction` in `src/site.config.ts` with your Formspree or Netlify Forms endpoint.
