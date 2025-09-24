// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDXe2mD1OCZpUm_SBuYbIiy8YVx7k4idHA",
  authDomain: "booking-system-16d13.firebaseapp.com",
  projectId: "booking-system-16d13",
  storageBucket: "booking-system-16d13.appspot.com",
  messagingSenderId: "498724687206",
  appId: "1:498724687206:web:be2bc6315340bbd7988ca7",
  measurementId: "G-E9G21JGPST"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };
