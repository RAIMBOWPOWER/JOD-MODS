// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQ82wFvnKydmQmGIDMibUE8ZDbSAUgwqE",
  authDomain: "jod-mods.firebaseapp.com",
  databaseURL: "https://jod-mods-default-rtdb.firebaseio.com",
  projectId: "jod-mods",
  storageBucket: "jod-mods.firebasestorage.app",
  messagingSenderId: "786735140993",
  appId: "1:786735140993:web:ae0953719500c5601dbd80",
  measurementId: "G-ZP2XP6TFFP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };