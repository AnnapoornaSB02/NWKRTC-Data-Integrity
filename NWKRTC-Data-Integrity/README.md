# NWKRTC Data & Integrity — Annapoorna

**Contributor:** Annapoorna  
**Area:** Data & Integrity  
**Project:** NWKRTC BusTrack

## Contribution files
- `src/firebase.js` — initializes Firebase App, Realtime Database and Authentication from Vite environment variables; configures browser-session persistence and a secondary Auth instance.
- `src/data/dbHelpers.js` — reusable Realtime Database list subscription, driver-specific trip query, date/time helpers and place-coordinate lookup.
- `database.rules.json` — the project's Firebase Realtime Database security rules.
- `.env.example` — names of required client-side environment variables with blank values.

## Important integration note
These are selected contribution files from the main React/Vite application, not a complete standalone application. `dbHelpers.js` imports `placeCoords` from `src/data/busData.js`, which is maintained in the Logic & Rule contribution. When integrating, retain the original folder paths and include that dependency.

## Firebase environment setup
Create a local `.env` file from `.env.example` and fill it with the Firebase web app configuration. **Do not commit `.env`, service-account JSON files, private keys, passwords, or other secrets.** The example file intentionally contains blank values.

## Security review note
The included `database.rules.json` is the rules file supplied in the project ZIP. Review and test it in the Firebase Emulator or a non-production Firebase project before publishing. In particular, confirm that every role and write path is restricted as intended. Do not treat a checked-in rules file as proof that the live Firebase project is secure.

## Suggested GitHub commit
`Add Firebase setup, database helpers and Realtime Database rules`

## Validation status
This contribution package contains source files and documentation. No Firebase Emulator or live-database security test was run while preparing this package.
