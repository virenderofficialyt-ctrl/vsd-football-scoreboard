
import { initializeApp, getApp, getApps } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";

import {
  getDatabase,
  ref,
  onValue,
  set,
  update,
  get,
  remove
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCIDSHAFN5MLn8EQm0uop0RvnwNZLOEAW4",
  authDomain: "vsd-live.firebaseapp.com",
  databaseURL: "https://vsd-live-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "vsd-live",
  storageBucket: "vsd-live.firebasestorage.app",
  messagingSenderId: "856809346381",
  appId: "1:856809346381:web:9ccd489cb4c23ba3c1d304",
  measurementId: "G-Z2DBELQCRS"
};

export const BROADCAST_ROOT_PATH = "vsd_broadcast";

export function isFirebaseConfigValid() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getBroadcastDatabase() {
  return getDatabase(getFirebaseApp());
}

export {
  ref,
  onValue,
  set,
  update,
  get,
  remove
};
