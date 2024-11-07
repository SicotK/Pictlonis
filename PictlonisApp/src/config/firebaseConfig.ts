// Import des fonctions nécessaires
import { initializeApp } from "firebase/app";
import { initializeAuth } from 'firebase/auth';
import { getReactNativePersistence} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAnalytics, isSupported } from "firebase/analytics";
import { getDatabase } from "firebase/database";

// Configuration de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBNKMzBqyfghFxVJKPSumuAgyT87F3VqtY",
  authDomain: "pictlonis-67b23.firebaseapp.com",
  databaseURL: "https://pictlonis-67b23-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "pictlonis-67b23",
  storageBucket: "pictlonis-67b23.appspot.com",
  messagingSenderId: "947722886185",
  appId: "1:947722886185:web:fd2ff305b5667de0439038",
  measurementId: "G-F2QC54F9PD"
};

// Initialisation de Firebase
const appFirebase = initializeApp(firebaseConfig);

// Initialisation de Firebase Auth avec AsyncStorage pour la persistance
const auth = initializeAuth(appFirebase, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialisation conditionnelle de Firebase Analytics
const analytics = isSupported().then((supported) => {
  if (supported) {
    return getAnalytics(appFirebase);
  } else {
    console.log('Firebase Analytics is not supported in this environment.');
    return null;
  }
});

// Initialisation de Firebase Realtime Database
const database = getDatabase(appFirebase);

// Exportation des instances Firebase nécessaires
export { appFirebase, auth, analytics, database };
