// Connects the website to Firebase (database + login).
// Your keys come from the ".env" file (see README.md).
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth, setPersistence, browserSessionPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const configured = Boolean(firebaseConfig.databaseURL && firebaseConfig.apiKey);
const app = configured ? initializeApp(firebaseConfig) : null;

export const db = app ? getDatabase(app) : null;
export const auth = app ? getAuth(app) : null;

// A second connection used ONLY by the admin to create driver accounts,
// so creating a driver does not log the admin out.
export const secondaryAuth = app ? getAuth(initializeApp(firebaseConfig, "secondary")) : null;

// Login lasts only for this browser tab (closing the tab logs out)
if (auth) setPersistence(auth, browserSessionPersistence);
