import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

// -------------------------
// Firebase Config (same as app.js)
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
// Elements
const balanceSpan = document.getElementById("balance");
const amountInput = document.getElementById("amount");
const addMoneyBtn = document.getElementById("addMoneyBtn");
const logoutBtn = document.getElementById("logoutBtn");

// -------------------------
// Check if user is logged in
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
  } else {
    const snap = await getDoc(doc(db, "users", user.uid));
    balanceSpan.innerText = snap.data().balance;
  }
});

// -------------------------
// Add money
addMoneyBtn.onclick = async () => {
  const user = auth.currentUser;
  if (!user) return alert("Log in first.");

  const amt = Number(amountInput.value);
  if (amt <= 0) return alert("Enter a valid amount.");

  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const newBal = snap.data().balance + amt;

  await updateDoc(ref, { balance: newBal });
  balanceSpan.innerText = newBal;

  amountInput.value = ""; // clear input
};

// -------------------------
// Logout
logoutBtn.onclick = async () => {
  await signOut(auth);
  window.location.href = "index.html";
};
