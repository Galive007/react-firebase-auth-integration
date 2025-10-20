// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA9yj_thZ4NI2sM0cHib9Yoyt1_bmQaZsw",
    authDomain: "react-firebase-auth-46f53.firebaseapp.com",
    projectId: "react-firebase-auth-46f53",
    storageBucket: "react-firebase-auth-46f53.firebasestorage.app",
    messagingSenderId: "227816581059",
    appId: "1:227816581059:web:83cd01131840f4f82abf76"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);