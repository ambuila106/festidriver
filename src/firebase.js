import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBW57mXUElJTwCUk6Z6A3UnbLT_NAyO_1g",
  authDomain: "festidriver.firebaseapp.com",
  projectId: "festidriver",
  storageBucket: "festidriver.firebasestorage.app",
  messagingSenderId: "351040484888",
  appId: "1:351040484888:web:3ecde95eaf4cae94ec356d",
  measurementId: "G-JW85W8JF7D"
}


const app = initializeApp(firebaseConfig);

// Firebase Auth (Google)
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
