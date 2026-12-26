import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCIDSHAFN5MLn8EQm0uop0RvnwNZLOEAW4",
  authDomain: "vsd-live.firebaseapp.com",
  databaseURL: "https://vsd-live-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vsd-live",
  storageBucket: "vsd-live.firebasestorage.app",
  messagingSenderId: "856809346381",
  appId: "1:856809346381:web:9ccd489cb4c23ba3c1d304",
  measurementId: "G-Z2DBELQCRS"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

export { app, db, auth };
