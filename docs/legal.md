# Legal launch checklist

openARTlas includes privacy, disclaimer, and Impressum pages, but public launch needs operator details and jurisdiction-specific review.

## Before production

- Replace every bracketed field in `impressum.html` and `privacy.html`.
- Add a real privacy contact.
- Confirm required VAT, register, dispute resolution, and supervisory authority fields for your jurisdiction.
- Keep coordinates local unless you add a backend and update the privacy policy.
- Do not expose API keys in browser code.
- Verify ticket, exhibition, closure, value, and image-license claims before marketing.

## Current defaults

- No analytics.
- First party cookie stores only location startup preference.
- Coordinates use session storage and expire after six hours.
- Venue cards preserve official and source links.
