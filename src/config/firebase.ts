import './polyfill';
import { initializeApp } from 'firebase/app';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-ignore
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

// Firebase configuration mapped from google-services.json
const firebaseConfig = {
  apiKey: "AIzaSyCjjsdekq606kSzuOrQ01HXyjetcMSLGyA",
  authDomain: "schuber-12563.firebaseapp.com",
  projectId: "schuber-12563",
  storageBucket: "schuber-12563.firebasestorage.app",
  messagingSenderId: "767178914651",
  appId: "1:767178914651:android:f49a1d58475ca82294f87e"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore Database with long-polling to prevent 20s streaming timeouts on React Native
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

export { app, auth, db };
