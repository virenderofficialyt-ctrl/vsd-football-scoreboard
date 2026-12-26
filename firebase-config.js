import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-database.js";

// ============================================================================
// VSD ENTERTAINMENTS – EXISTING FIREBASE WEB APP CONFIGURATION
// Firebase Console -> Project Settings -> General -> Your apps -> SDK setup
// Yahan sirf apni existing Web App config paste karein (Admin SDK key nahi).
// ============================================================================
export const firebaseConfig = {
  apiKey: "PASTE_YOUR_EXISTING_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://vsd-live-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_YOUR_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

export const BROADCAST_ROOT_PATH = "vsd_broadcast";

export function isFirebaseConfigValid(config = firebaseConfig) {
  return Boolean(
    config &&
    typeof config.apiKey === "string" &&
    config.apiKey.trim() !== "" &&
    !config.apiKey.startsWith("PASTE_") &&
    typeof config.databaseURL === "string" &&
    config.databaseURL.trim() !== "" &&
    !config.databaseURL.startsWith("PASTE_") &&
    typeof config.projectId === "string" &&
    config.projectId.trim() !== "" &&
    !config.projectId.startsWith("PASTE_")
  );
}

export function getFirebaseApp() {
  if (!isFirebaseConfigValid(firebaseConfig)) {
    return null;
  }
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getBroadcastDatabase() {
  const app = getFirebaseApp();
  if (!app) {
    return null;
  }
  return getDatabase(app);
}
