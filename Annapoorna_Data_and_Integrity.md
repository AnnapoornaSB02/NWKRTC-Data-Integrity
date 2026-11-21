# Contribution Report – Data & Integrity

**Student:** Annapoorna  
**Project:** NWKRTC BusTrack  
**Assigned area:** Data & Integrity

## Responsibilities
- Set up the Firebase connection used by the application.
- Maintain the Realtime Database helper functions.
- Organise the database access structure and security rules.
- Support reliable retrieval of bus, route, driver and trip data.
- Keep Firebase configuration values outside the public source repository.

## Work included in this contribution
- `src/firebase.js` – Firebase app, Realtime Database and Authentication initialization using Vite environment variables.
- `src/data/dbHelpers.js` – reusable database list subscription and helper functions.
- `database.rules.json` – Firebase Realtime Database rules supplied with the project.
- `.env.example` – example names for the required environment variables, without actual credentials.

## Responsibility during the project
I am responsible for the data and Firebase foundation used by the other modules. I should review database structure, validate data access and ensure that the security rules are tested before deployment.

## Note
The included rules must be reviewed and tested in the intended Firebase environment. This report describes the files included in my contribution; it does not claim that a live security audit has been completed.
