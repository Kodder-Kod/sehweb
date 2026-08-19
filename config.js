import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyChA3-A0oytTD1WyTJ0xR8FmeK58a1ld6M",
  authDomain: "sehwebsite-a983e.firebaseapp.com",
  databaseURL: "https://sehwebsite-a983e-default-rtdb.firebaseio.com",
  projectId: "sehwebsite-a983e",
  storageBucket: "sehwebsite-a983e.firebasestorage.app",
  messagingSenderId: "1084207646768",
  appId: "1:1084207646768:web:60cdd50f8a1bf8ade4c5f5",
  measurementId: "G-G2EFRRJ99X"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


