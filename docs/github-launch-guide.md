# openARTlas GitHub launch guide

This repository is ready for a static GitHub Pages deployment with an automated refresh workflow.

## What GitHub Pages can do

- Host the openARTlas web app.
- Run scheduled GitHub Actions refresh jobs.
- Build and deploy the current standalone site.
- Update venues, people guides, open images, free events, UNESCO heritage records, source-backed contacts, and refresh statistics when upstream sources expose usable data.

## What GitHub Pages cannot do alone

GitHub Pages is static hosting. It cannot store public user ratings by itself. For server-stored ratings, use the included Cloudflare Pages Function and D1 database, or connect another backend at `/api/ratings`.

## Upload method, no command line

1. Create a new GitHub repository.
2. Name it `openartlas` or `openartlas.com`.
3. Do not add a separate starter README if you plan to upload the full ZIP contents.
4. Open the repository.
5. Choose **Add file**.
6. Choose **Upload files**.
7. Drag the unzipped contents of this package into GitHub.
8. Commit to the `main` branch.
9. Go to **Settings**.
10. Go to **Pages**.
11. Set **Build and deployment** to **GitHub Actions**.
12. Go to **Actions**.
13. Select **Evergreen refresh and deploy openARTlas V33**.
14. Click **Run workflow**.
15. Wait until the workflow is green.

## Custom domain

1. Go to **Settings** > **Pages**.
2. Enter `openARTlas.com` as the custom domain.
3. Save.
4. Add the DNS records at the domain registrar according to the current GitHub Pages custom-domain instructions.
5. Enable **Enforce HTTPS** after DNS verification finishes.

## Optional repository variables and secrets

Add these only when needed.

Variables:

- `OPENAI_MODEL`
- `OPENARTLAS_AI_ENDPOINT`
- `OPENARTLAS_EXTERNAL_RATINGS_URL`
- `OPENARTLAS_RATING_IMPORT_LIMIT`
- `OPENARTLAS_RATING_ENDPOINT`
- `OPENARTLAS_GOOGLE_CMP_READY`
- `OPENARTLAS_ADSENSE_CLIENT`
- `OPENARTLAS_ADSENSE_HERO_SLOT`

Secrets:

- `OPENAI_API_KEY`
- `OPENARTLAS_GOOGLE_PLACES_API_KEY`
- `OPENARTLAS_TRIPADVISOR_API_KEY`

Use rating provider keys only when your account and license permit importing and transforming the data.

## Recommended go-live setup

- Use GitHub Pages for the static front end.
- Use Cloudflare Pages Functions and D1 for public user ratings.
- Keep personalized advertising disabled until a certified CMP and approved vendor setup are active.
