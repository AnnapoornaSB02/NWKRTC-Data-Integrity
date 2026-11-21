# Firebase and Database Notes

## Firebase initialization
The application reads these Vite variables:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_DATABASE_URL`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`

The app is initialized only when the API key and database URL are present. It exports:
- `db` — Firebase Realtime Database instance
- `auth` — primary Firebase Authentication instance
- `secondaryAuth` — second Auth instance used by the admin workflow when creating driver accounts

Authentication persistence is configured as browser-session persistence.

## Realtime Database helper
`useList(path, driverUid)` subscribes to a database path with `onValue`. If a `driverUid` is supplied, it applies an `orderByChild("driverUid")` and `equalTo(driverUid)` query. It returns `items`, `loading`, and `error`, and unsubscribes when the component is cleaned up.

## Security rules
See the root `database.rules.json`. The rules deny root-level reads and writes by default and then define path-specific permissions for users, buses, routes, drivers, trips, live locations and notifications.

The live-location and public bus/route read permissions are explicit in the supplied rules. Review whether public reads are appropriate for the actual deployment and data being stored.
