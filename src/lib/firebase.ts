// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || ""
};

if (!firebaseConfig.apiKey) {
  console.warn('Firebase configuration is missing. Please set the VITE_FIREBASE_* environment variables.');
}

// Initialize Firebase
// console.log('Initializing Firebase...');
const app = initializeApp(firebaseConfig);
// console.log('Firebase app initialized:', app);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

// console.log('Firebase services initialized:', { auth, db, analytics });

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
// Add email scope to ensure we get the user's email
googleProvider.addScope('email');
googleProvider.addScope('profile');

// Export the app instance
export default app;
