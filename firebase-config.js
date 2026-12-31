import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDa_R5hgklgKOJxfQ11WsVCOJ_isO-fSbw",
  authDomain: "digital-wani-dd492.firebaseapp.com",
  projectId: "digital-wani-dd492",
  storageBucket: "digital-wani-dd492.firebasestorage.app",
  messagingSenderId: "719826731609",
  appId: "1:719826731609:web:0e74a7e679afbfe25a6748",
  measurementId: "G-QDP9F16JT0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
