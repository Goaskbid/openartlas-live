# openARTlas V34 bootstrap

This package is below browser upload limits. Upload it to GitHub, run the Actions workflow, and the scheduled refresh will expand the generated venue graph during deployment.

# openARTlas V33 Champion

Location-first culture planning for openARTlas.com. It ranks museums, exhibitions, master works, historical places, secondary venues, free windows, public transport, images, artist trails, history personalities, maps, and ICS exports.

## What is included

- New openARTlas branding and deployable logo assets.
- Central sponsor window below the header.
- Direct sold ad inventory through `public/data/ads.direct.json`.
- Third party ad code disabled until CMP and vendor configuration are active.
- Startup location gate with a first party cookie for nearby or world mode.
- No account system and no analytics in the default build.
- 18,482 launch venues plus scheduled UNESCO World Heritage import.
- 24,031 bundled full-atlas records.
- 474 grouped culture guides across artists, writers, poets, scientists, inventors, composers, thinkers, and history.
- Nazi-associated and extremist propaganda-risk figures are excluded from public culture guides.
- Mobile and tablet-first UI with two-column maximum desktop results.
- Category colour system, open image fallback, transit links, ICS export, and MapLibre map.
- Privacy, disclaimer, Impressum, advertising page, ads.txt, runtime ad config, and legal docs.
- GitHub Actions evergreen refresh, UNESCO World Heritage import, image enrichment, optional rating import, and GitHub Pages deploy.

## Run locally

```bash
npm install
npm run test
npm run validate
npm run build
npx http-server .
```

Use localhost for location testing. Browser geolocation does not work from a plain local file URL.

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to Settings, Pages, Build and deployment, Source, GitHub Actions.
3. Run the workflow, or push to `main`.
4. Optional: add `OPENAI_API_KEY` as a repository secret for refresh-time AI route summaries.
5. Optional: set `OPENAI_MODEL` as a repository variable.
6. Optional: configure a certified CMP and ad vendor IDs as repository variables before loading third party ad scripts.
7. Optional: configure `OPENARTLAS_AI_ENDPOINT` as a repository variable if you add a private server endpoint for live AI narratives.

The workflow runs every six hours and overnight UTC. It refreshes venue sources, imports the UNESCO World Heritage layer, enriches open images, imports source-backed free events, imports permitted rating feeds when configured, writes runtime config, validates, tests, builds the standalone page, commits generated data, and deploys to Pages.

## Advertising activation

The sponsor slot works immediately as a direct sales slot. To sell live inventory:

1. Get written advertiser approval for creative, trademarks, images, claims, dates, and landing page.
2. Add direct sold creative to `public/data/ads.direct.json`.
3. Replace `ads.txt` after ad vendor or exchange approval.
4. Add a CMP before personalized ads or third party ad scripts in the EEA, UK, or Switzerland.
5. Use email, a form provider, Stripe Payment Links, or a backend to automate contracts and payment.

Static GitHub Pages can host the placement and data. It cannot process payment or contracts alone.

## Legal launch checklist

- Confirm operator, VAT, register, and tax details.
- Confirm local consumer, advertising, and imprint requirements.
- Sign processor agreements with hosting, CMP, ad, analytics, AI, form, or payment vendors.
- Verify direct sold creative rights before publishing.
- Keep source links and image attribution visible.
- Verify venue hours, ticketing, closures, and public transport before relying on route output.

## V33 launch additions

- Popular and world-class tags for high-prominence venues when no live community score exists.
- UNESCO World Heritage import from the official DataHub during scheduled refresh.
- Third-party review links in the detail drawer without copying third-party review text or ratings.
- Clearer server rating contract through the included Cloudflare Pages Function and D1 schema.
- Expanded grouped culture guides while excluding Nazi-associated public guide entries.

## V31 mobile launch additions

- Visible startup location panel before the full atlas loads.
- Preboot geolocation capture for mobile previews.
- Expanding nearby radius with nearest named venue fallback.
- More culture guides for artists, writers, scientists, composers, and historical figures.
- Source-backed free event layer for operas, churches, and concert halls.
- Conservative compliance defaults, no analytics or third-party ad scripts by default.
- PWA-ready app roadmap in `docs/app-roadmap.md`.


## V31 header correction

The supplied openARTlas logo is used as a transparent-background asset in the header, watermark, favicon, and fallback media treatments. The large blank poster header issue is removed.
