# Data model

The static seed file lives at `public/data/venues.seed.json`.

The scheduled crawler writes `public/data/venues.generated.json` when it runs. The app tries generated data first and falls back to seed data.

Venue fields are intentionally flat so the site can run on GitHub Pages without a server.

`priceRules` are date-aware. The browser checks each day in the visitor's trip window and creates matching free occurrences.

`closureWindows` block open status during renovations, seasonal closures, and major construction.
