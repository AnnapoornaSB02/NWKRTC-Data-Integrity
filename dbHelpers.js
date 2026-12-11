import { useState, useEffect } from "react";
import { ref, onValue, query, orderByChild, equalTo } from "firebase/database";
import { db } from "../firebase.js";
import { placeCoords } from "./busData.js";

// Today's date as 2026-11-20 (local time)
export function todayString() {
  return new Date().toLocaleDateString("en-CA");
}

// Current time as 10:15 AM
export function nowTime() {
  return new Date()
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })
    .toUpperCase();
}

// "06:30" -> "6:30 AM"
export function to12h(time) {
  if (!time) return "-";
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

// Finds map coordinates of a known place name (Hubballi, Dharwad...)
export function findCoords(name) {
  const key = Object.keys(placeCoords).find(
    (k) => k.toLowerCase() === String(name).trim().toLowerCase()
  );
  return key ? placeCoords[key] : null;
}

// Reads a list from the database and keeps it updated live.
// Pass driverUid to read only that driver's trips.
export function useList(path, driverUid) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    const base = ref(db, path);
    const q = driverUid ? query(base, orderByChild("driverUid"), equalTo(driverUid)) : base;
    const stop = onValue(
      q,
      (snap) => {
        const data = snap.val() || {};
        setItems(Object.entries(data).map(([id, v]) => ({ id, ...v })));
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => stop();
  }, [path, driverUid]);

  return { items, loading, error };
}
