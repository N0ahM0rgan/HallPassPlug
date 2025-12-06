import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } 
  from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, setDoc } 
  from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

// -------------------------
// Firebase Config (your actual one)
const firebaseConfig = {
  apiKey: "AIzaSyBX_AvCH1TicNqzAOz5-RmAjh8eJRXx0sw",
  authDomain: "hallpassplug.firebaseapp.com",
  projectId: "hallpassplug",
  storageBucket: "hallpassplug.firebasestorage.app",
  messagingSenderId: "13954732996",
  appId: "1:13954732996:web:1b9b20398cc7e17aed0a91",
  measurementId: "G-2W76HY5FPT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// -------------------------
// SIGNUP
document.getElementById("signupBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCredential.user.uid;

  await setDoc(doc(db, "users", uid), { balance: 0 });

  alert("Account created!");
  window.location.href = "home.html"; // redirect to home page
};

// -------------------------
// LOGIN
document.getElementById("loginBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  window.location.href = "home.html"; // redirect to home page
};
