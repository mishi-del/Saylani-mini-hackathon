
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB_0T_DmXaIUFEUJ4kUHl9xKXHb8tIUnVU",
  authDomain: "pre-hackathon-2.firebaseapp.com",
  projectId: "pre-hackathon-2",
  storageBucket: "pre-hackathon-2.firebasestorage.app",
  messagingSenderId: "412184639590",
  appId: "1:412184639590:web:5a34e9ed5652c2180c95a7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
