// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNKMzBqyfghFxVJKPSumuAgyT87F3VqtY",
  authDomain: "pictlonis-67b23.firebaseapp.com",
  projectId: "pictlonis-67b23",
  storageBucket: "pictlonis-67b23.appspot.com",
  messagingSenderId: "947722886185",
  appId: "1:947722886185:web:fd2ff305b5667de0439038",
  measurementId: "G-F2QC54F9PD"
};

// Initialize Firebase
const appFirebase = initializeApp(firebaseConfig);
const analytics = getAnalytics(appFirebase);

export default appFirebase;