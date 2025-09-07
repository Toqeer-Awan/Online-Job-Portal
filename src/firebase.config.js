// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJh-zB0597WbJEJsqqNMT4r2dA8pQ2Fmo",
  authDomain: "job-portal-fbf42.firebaseapp.com",
  projectId: "job-portal-fbf42",
  storageBucket: "job-portal-fbf42.appspot.com",
  messagingSenderId: "45798760875",
  appId: "1:45798760875:web:9f554d2dc5b3fc3929f2ee",
  measurementId: "G-D46KL7Z4X4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
