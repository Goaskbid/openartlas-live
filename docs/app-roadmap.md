# openARTlas app roadmap

## Current launch mode

openARTlas ships as a PWA-ready website.

It includes:

- `manifest.webmanifest`
- service worker cache
- mobile-first layout
- HTTPS geolocation flow
- local first 5-star ratings
- session-only coordinates
- no account requirement
- no analytics by default

## Why location may fail in previews

Browser location requires a secure top-level context and a user gesture. Embedded file viewers, chat previews, and some in-app browsers can block the permission sheet.

The site now includes:

- visible startup location panel before the heavy atlas loads
- preboot location capture
- full-page fallback action
- clear diagnostic text
- city search fallback
- expanding radius until at least one named venue appears

## Real app path

### Phase 1, PWA

Deploy openARTlas.com on HTTPS.

Use the existing manifest and service worker.

Test install on:

- iOS Safari
- Android Chrome
- desktop Chrome
- desktop Safari

### Phase 2, app shell

Wrap the same web app with Capacitor.

Use native geolocation permission prompts for iOS and Android.

Keep the same privacy rules:

- ask before location
- do not store exact coordinates in cookies
- store recent location only on device
- give clear reset controls

### Phase 3, backend services

Add a small server endpoint for:

- community ratings aggregation
- abuse control
- optional AI itinerary generation
- ad campaign booking requests
- CMP and consent audit logs

Never put API keys in browser code.

### Phase 4, store launch

Prepare:

- app privacy labels
- terms
- data deletion path
- support email
- rights and takedown path
- accessibility check
- OS permission wording
