# Akhil Insights — Portfolio of Akhil Shibu

Static portfolio website and single-page ATS resume generator for **Akhil Shibu**, Data Analyst, Business Intelligence Analyst, and Business Analyst (**MCA graduate, 2026 — CGPA 8.48**, University of Kerala).

- **Website:** [https://www.akhilinsights.com](https://www.akhilinsights.com)
- **LinkedIn:** [https://www.linkedin.com/in/-akhilshibu](https://www.linkedin.com/in/-akhilshibu)
- **GitHub:** [https://github.com/eraofemperor](https://github.com/eraofemperor)
- **Email:** akhilshibu03@gmail.com

## Highlights & Verified Projects

1. **Road Accident Analytics (2020–2025)** — Extracted and reconciled six years of official district-wise [Kerala Police PDFs](https://keralapolice.gov.in/road-accidents) into a 114-row structured SQL & Power BI dataset (`+79%` accidents vs. `+25%` deaths, top 5 districts = `39%`, Palakkad #1 lethality at `12.3 deaths per 100` despite ranking #6 in volume).
2. **DataSentrix: Automated Python & Django Analytics Platform** — Web-based data quality & analytics platform tested on a `200,000-row` dataset across five deterministic validation checks (schema/type validation, null primary keys, exact duplicates, Z-score outlier isolation at `|z| > 3.0`, and KPI parity against an existing benchmark tool). Status: *Soon to be live*.
3. **Bike Sales Analysis (Microsoft Excel Dashboard)** — Interactive Pivot Tables, Power Query, XLOOKUP, and slicers analyzing `1,000` Kaggle customer records (`56,360,000` total income): North America drives `57%` of income, Pacific `22%`, Bachelors buyers `31%`, and `0–1 Miles` leads commute purchases ([Public GitHub repo](https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard)).

## Repository Architecture & Commands

- `build/site.mjs` — Single source of truth for profile metadata, case studies, FAQs, freelance services, and per-page `lastmod` dates.
- `build/articles.mjs` — Answer-first technical articles on SQL window functions, Power BI star-schema/DAX dashboards, fresher skills, and client hiring checklists.
- `build/build.mjs` — Zero-framework static site generator emitting semantic HTML, Schema.org `@graph` JSON-LD, WebP responsive images, `sitemap.xml`, `robots.txt`, `feed.xml`, `llms.txt`, and `llms-full.txt`.
- `build/generate-pdf.mjs` — Renders the standalone single-page A4 ATS PDF (`assets/Akhil_Shibu_Data_Analyst_CV.pdf`) directly from `resume/index.html` + `css/style.css`.
- `build/validate.mjs` — Automated Technical SEO, Schema.org, entity-separation, internal/fragment-link, privacy, and data-consistency validator.

```powershell
npm run build   # Compile TypeScript and build all static pages, feeds, and WebP assets
npm test        # Run Technical SEO, Schema.org, AEO, and consistency validation
npm run pdf     # Regenerate assets/Akhil_Shibu_Data_Analyst_CV.pdf from /resume/
npm start       # Serve locally at http://127.0.0.1:3333
```
