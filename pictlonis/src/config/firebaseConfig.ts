import { initializeApp } from "firebase/app";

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

const app = initializeApp(firebaseConfig);

export default app;
