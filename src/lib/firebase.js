import { initializeApp } from 'firebase/app';
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyB4y5jQ5jHo43qW7ijGP0zrq8k_N5mSy48",
  authDomain: "ebenezer-barbearia.firebaseapp.com",
  projectId: "ebenezer-barbearia",
  storageBucket: "ebenezer-barbearia.firebasestorage.app",
  messagingSenderId: "834532187650",
  appId: "1:834532187650:web:66d6f763f6dabcc4c9511b",
  measurementId: "G-4LS0JKXQLN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Initialize and export core services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
