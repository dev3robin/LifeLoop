
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyBFdfLS92q3jiLAQQKeIAGiFmQzPIYBC8s",
  authDomain: "lifeloop-19e2c.firebaseapp.com",
  projectId: "lifeloop-19e2c",
  storageBucket: "lifeloop-19e2c.firebasestorage.app",
  messagingSenderId: "939457094063",
  appId: "1:939457094063:web:5919013de3a097452c8f5a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);