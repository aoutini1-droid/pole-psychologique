import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDGk9Ej0rjY2A4bhqPq3fjLdcmPtTmHDG4",
  authDomain: "clinic-ai-87e5c.firebaseapp.com",
  projectId: "clinic-ai-87e5c",
  storageBucket: "clinic-ai-87e5c.firebasestorage.app",
  messagingSenderId: "692717353848",
  appId: "1:692717353848:web:e1f8f449c50cb3c672268d",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);