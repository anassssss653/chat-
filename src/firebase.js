// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDsmUuj0gQMrictsKYLASz6-Eml9lyGl54",
  authDomain: "mohd-anas-ba56d.firebaseapp.com",
  projectId: "mohd-anas-ba56d",
  storageBucket: "mohd-anas-ba56d.firebasestorage.app",
  messagingSenderId: "173369932426",
  appId: "1:173369932426:web:72e4e4a59f5141ab8e8b73",
  measurementId: "G-WRLBNEYYF7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};