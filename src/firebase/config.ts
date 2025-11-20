// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyD1qayBveIM9rUPJADxha0tRctQ5mJfF0U",
  authDomain: "zua-car.firebaseapp.com",
  projectId: "zua-car",
  storageBucket: "zua-car.firebasestorage.app",
  messagingSenderId: "33080094825",
  appId: "1:33080094825:web:9fc623968b1355ab16f2f8"
};

// Initialize Firebase
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];