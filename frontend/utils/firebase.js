// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-f75e3.firebaseapp.com",
  projectId: "cortexai-f75e3",
  storageBucket: "cortexai-f75e3.firebasestorage.app",
  messagingSenderId: "166702960771",
  appId: "1:166702960771:web:64a3d495ee934dab8c4bb6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const googleProvider =  new GoogleAuthProvider()