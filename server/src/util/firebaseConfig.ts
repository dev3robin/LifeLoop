
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDUmVGl3MJRevAYjNraU9ORABS0JTQ7kUI",
  authDomain: "todo-535.firebaseapp.com",
  projectId: "todo-535",
  storageBucket: "todo-535.appspot.com",
  messagingSenderId: "1013260085329",
  appId: "1:1013260085329:web:4422a91dc60b941c7fb070",
  measurementId: "G-TYWGDXFKQR"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);