# Compliance scaffold

openARTlas V26 ships with a practical compliance baseline.

## Privacy-by-design choices

- No account system.
- No advertising tracker in the build.
- Browser geolocation requires user permission.
- Location is stored in session storage for up to six hours.
- The location-choice cookie stores only `nearby` or `world`.
- Live nearby search discloses that coordinates and radius go to OpenStreetMap Overpass.
- Google Maps transit links are click-out links, not embedded tracking code.
- Wikimedia Commons image lookup caches image metadata locally for 30 days.

## Pages included

- `privacy.html`
- `disclaimer.html`
- `impressum.html`

## Before launch

- Add the legal operator name, address, contact email, registration numbers, VAT data, representative data, and dispute-resolution text.
- Confirm whether a local Impressum, commercial register disclosure, EU representative, Swiss representative, data-processing agreement, or consumer-law statement is needed.
- Confirm source API terms and rate limits.
- Confirm image-license display requirements before commercial reuse.
- Confirm whether analytics, payments, newsletter, or accounts are added later. If yes, update the privacy policy and consent flow.
