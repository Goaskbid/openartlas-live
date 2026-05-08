# Deployment

openARTlas V26 is ready for GitHub Pages.

## Workflow

`.github/workflows/refresh-and-deploy.yml` runs on:

- push to `main`
- manual dispatch
- every six hours by cron

## Pipeline

1. Install Node 20.
2. Refresh Wikidata, OpenStreetMap, and curated source layers.
3. Enrich images through Wikimedia Commons search.
4. Generate optional AI curation cache when `OPENAI_API_KEY` exists.
5. Validate data.
6. Run search tests.
7. Build `openartlas-standalone.html`.
8. Commit generated files.
9. Deploy to GitHub Pages.

## Required settings

In GitHub repository settings:

- Pages source: GitHub Actions.
- Actions permissions: allow workflow to read and write repository contents.

Optional secret:

- `OPENAI_API_KEY`

Optional variable:

- `OPENAI_MODEL`
