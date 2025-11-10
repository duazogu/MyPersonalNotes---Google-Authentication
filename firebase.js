// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZ3ivPNv-rf4gbWBNhGcP69XAHkyO-gkM",
  authDomain: "mypersonalnotes-34e8a.firebaseapp.com",
  projectId: "mypersonalnotes-34e8a",
  storageBucket: "mypersonalnotes-34e8a.firebasestorage.app",
  messagingSenderId: "683012493569",
  appId: "1:683012493569:web:b9ec76e627271493734b00",
  measurementId: "G-0JYNW75YZN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export default app;