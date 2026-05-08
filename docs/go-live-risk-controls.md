# openARTlas go-live risk controls

## Data rights

openARTlas avoids scraping protected scores or copying provider reviews. Launch scores come from the openARTlas internal model. Third-party review pages are linked as outbound references. Licensed provider feeds can be imported only when credentials and terms allow that use.

## Multimedia rights

Venue and artwork images must come from exact venue files, artwork files, Wikimedia Commons metadata, official open media, or the openARTlas fallback icon system. Unknown or unclear image rights are not promoted as venue images.

## Location privacy

The app requests browser location only after the user action or startup choice. Coordinates are not stored in cookies. The location choice cookie stores only the mode preference.

## User ratings

Public user stars must be stored server-side through the included `/api/ratings` endpoint or an equivalent backend. Static GitHub Pages alone cannot persist shared community ratings.

## Advertising

Direct sponsor inventory is available through `public/data/ads.direct.json`. Programmatic or personalized ads stay disabled until a certified CMP, vendor IDs, and correct seller records are configured.

## Legal pages

The launch package includes Impressum, Privacy, Disclaimer, Media policy, and Advertise pages. Operator details are filled from the supplied information. Add VAT or commercial register details if the final business setup requires them.

## Pre-launch checks

- Confirm custom domain DNS.
- Confirm HTTPS.
- Confirm no placeholder copy.
- Confirm no broken page links.
- Confirm current legal pages.
- Confirm the rating endpoint, or keep rating submission disabled.
- Confirm ad scripts remain off unless consent and vendor setup are complete.
