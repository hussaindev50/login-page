// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot ,query} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDgBtFlLbkrcvWpCedaFaddwAwkYHKcquk",
  authDomain: "dash-board20.firebaseapp.com",
  projectId: "dash-board20",
  storageBucket: "dash-board20.appspot.com",
  messagingSenderId: "670755068211",
  appId: "1:670755068211:web:6a13ca79ab593219944646",
  measurementId: "G-799PT5E55Q",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export modules
export {
  getAuth,
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  collection,
  addDoc,
  getFirestore,
  db,
  onSnapshot,query
};
