import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBLlQVyWTIrtFRUn2sILnSJwoMkBEUpW2k",
  authDomain: "weddingc16.firebaseapp.com",
  projectId: "weddingc16",
  storageBucket: "weddingc16.firebasestorage.app",
  messagingSenderId: "67153268917",
  appId: "1:67153268917:web:9eff1d0c8eb1a00e0baefc",
  measurementId: "G-67W5VG282Y"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp };
export default app;
