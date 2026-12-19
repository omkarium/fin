# Finasteride Evidence Dossier

A single-page React app that turns the finasteride evidence dossier into a navigable site: a formal research paper, an integrative outlier-adjusted synthesis, a lay report, a deep dive into mechanisms, an evidence audit, a patient FAQ, a hormones/laboratory guide, and a searchable browser of 1,804 indexed PubMed records.

**Educational evidence synthesis — not medical advice.**

## Pages

- **Home** — overview, key numbers, bottom-line summary
- **Integrative Synthesis** — claim-by-claim adjudication, outlier rejection log, updated certainty grades
- **Research Paper** — systematic scoping review manuscript with references and appendices
- **Lay Report** — plain-language findings, expectations, monitoring, decision guide
- **Deep Dive** — 5α-reductase/neurosteroids, receptor changes, full side-effect catalogue, liver
- **Evidence Audit** — search flow, persistent-symptom studies, outlier register, trustworthiness scorecard
- **Patient FAQ** — common, severe, and rare effects; myths; red flags; questions for a prescriber
- **Hormones & Labs** — gynecomastia, aromatase/androgen balance, chemical map, blood-test methods (LC-MS/MS vs immunoassay)
- **Data Explorer** — search/filter/sort 1,804 PubMed records, expandable abstracts, PubMed links

## Tech stack

- React 18 + Vite
- React Router (hash routing, so it works on any static host, including GitHub Pages)
- `react-markdown` + `remark-gfm` for rendering the long-form content
- Plain CSS (no UI framework, no external fonts or CDN)
- `public/data/records.json` — the 1,804-record dataset

## Local development

Requires Node.js 20.19+ or 22.12+ (Node 24 tested).

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Deploy to GitHub Pages

This folder is self-contained and can be used as the root of its own repository.

1. Create a new GitHub repository and push the **contents of this folder** to the `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

Notes:
- `vite.config.js` uses `base: './'` and the app uses hash routes (`/#/doc/paper`), so no server-side rewrite rules are needed.
- The dataset is fetched from `./data/records.json` relative to the deployed page.

## Data and sources

The Data Explorer contains 1,804 records retrieved from PubMed/MEDLINE via five complementary queries (union of 1,808 unique PMIDs; 1,804 parsed), enriched with OpenAlex citation counts and retraction flags (1,796 matched). Records were screened programmatically; roughly 150–180 core human, meta-analytic, mechanistic, and outlier records were read manually, and ~90 sources are cited in the paper. Automated category flags are heuristics for finding candidates to read, not verified conclusions.

Other sources used in the documents: Europe PMC, openFDA labels (Propecia 1 mg, Proscar 5 mg), and NIH LiverTox.

## Disclaimer

This is an educational evidence synthesis for general information. It is not medical advice, diagnosis, or treatment. Dosing, stopping, and diagnostic decisions should be made with a qualified clinician who knows your history.
