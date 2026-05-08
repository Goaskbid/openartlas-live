# Mobile and location behavior

The app starts from the user's location when the browser already has geolocation permission. Otherwise, it shows a clear Start near me action.

Nearby mode stores coordinates in session storage only. Live nearby search sends a radius query to OpenStreetMap Overpass. It does not send a user profile or account identity.

The first result screen is optimized for phone and tablet use. Search, nearby, map, artist trails, and ICS export are always available from the bottom action bar.
