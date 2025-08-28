// Import the functions you need from the SDKs you need
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, setPersistence, browserLocalPersistence } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyASOYZU9OI454p5t9obtZP3mkA6ncawCBw",
  authDomain: "eventify-5e54d.firebaseapp.com",
  projectId: "eventify-5e54d",
  storageBucket: "eventify-5e54d.firebasestorage.app",
  messagingSenderId: "1035518806464",
  appId: "1:1035518806464:web:c5fb9df49b319cd639a025",
  measurementId: "G-0ZC704LYMG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

// Set auth persistence
setPersistence(auth, browserLocalPersistence);

console.log('Firebase initialized successfully');
