# openARTlas ratings server

User ratings must be server-stored. The frontend posts to `/api/ratings`.

Recommended launch host: Cloudflare Pages with Pages Functions and D1.

## Required production setup

1. Create a Cloudflare D1 database named `openartlas-ratings`.
2. Apply `migrations/0001_ratings.sql`.
3. Set the D1 binding to `OPENARTLAS_DB`.
4. Set `OPENARTLAS_RATING_SALT` as a secret.
5. Deploy the site through Cloudflare Pages connected to the GitHub repo.

The server stores venue id, rating value, timestamps, and a pseudonymous hash. It does not store raw IP address or user agent in the rating table.

## openARTlas score imports

Use only data that openARTlas has the right to process. The public UI displays the openARTlas score. Source handling remains in private operational records.
