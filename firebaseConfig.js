// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBbOwLGysDoK84cqfsgxQ5t9y6c6ig8wkk",
  authDomain: "meuprojeto-dl.firebaseapp.com",
  projectId: "meuprojeto-dl",
  storageBucket: "meuprojeto-dl.firebasestorage.app",
  messagingSenderId: "825062878150",
  appId: "1:825062878150:web:b859ebfea43ab91540e0c7",
  measurementId: "G-6G85519B65"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);