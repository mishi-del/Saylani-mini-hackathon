
import { auth, db } from "./firebase.js";
import { 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { 
  collection, addDoc, query, where, onSnapshot, deleteDoc, doc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");


onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const q = query(collection(db, "tasks"), where("userId", "==", user.uid));

  onSnapshot(q, snapshot => {
    taskList.innerHTML = "";
    snapshot.forEach(docSnap => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        ${docSnap.data().task}
        <button class="btn btn-sm btn-danger">Delete</button>
      `;

      li.querySelector("button").onclick = () => {
        deleteDoc(doc(db, "tasks", docSnap.id));
      };

      taskList.appendChild(li);
    });
  });

 
  addTaskBtn.onclick = async () => {
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    await addDoc(collection(db, "tasks"), {
      task: taskText,
      userId: user.uid,
      createdAt: Date.now()
    });

    taskInput.value = "";
  };
});
