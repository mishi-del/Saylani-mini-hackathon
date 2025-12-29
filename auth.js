
import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


const loginBtn = document.getElementById("btn2");
if (loginBtn) {
  loginBtn.onclick = () => {
    const email = document.getElementById("email").value;
    const pswd = document.getElementById("pswd").value;

    signInWithEmailAndPassword(auth, email, pswd)
      .then(() => location.href = "index.html")
      .catch(err => alert(err.message));
  };
}

const signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.onsubmit = e => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const pswd = document.getElementById("pswd").value;

    createUserWithEmailAndPassword(auth, email, pswd)
      .then(() => location.href = "login.html")
      .catch(err => alert(err.message));
  };
}

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.onclick = () => {
    signOut(auth)
      .then(() => location.href = "login.html")
      .catch(err => alert(err.message));
  };
}
