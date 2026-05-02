// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
} from "https://www.gstatic.com/firebasejs/10.7.2/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

const barButton = document.querySelector(".bar");
const navItems = document.querySelector(".nav-items");

barButton.addEventListener("click", function () {
  navItems.classList.toggle("hidden");
});

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCiLMsSnzaDPxXBo0hbAXsm4uHyR47htOE",
  authDomain: "personalportfolio-39e3b.firebaseapp.com",
  projectId: "personalportfolio-39e3b",
  storageBucket: "personalportfolio-39e3b.firebasestorage.app",
  databaseURL: "https://personalportfolio-39e3b-default-rtdb.firebaseio.com",
  messagingSenderId: "1083227394056",
  appId: "1:1083227394056:web:6a311e4453492a101701bd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const sendBtn = document.getElementById("submit-btn");

sendBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const name = document.getElementById("name-btn").value;
  const email = document.getElementById("email-btn").value;
  const message = document.getElementById("message-box").value;

  if (!name || !email || !message) {
    alert("Must fill all details");
    return;
  }

  const feedbackRef = ref(db, "feedbacks");

  push(feedbackRef, {
    name: name,
    email: email,
    message: message,
    time: new Date().toISOString(),
  })
    .then(() => {
      alert("Thanks for your valuable feedback....😊");
      document.getElementById("name-btn").value = "";
      document.getElementById("email-btn").value = "";
      document.getElementById("message-box").value = "";
    })

    .catch((error) => {
      alert(error);
    });
});

$(document).ready(function () {
  $("#project-btn").click(function () {
    $("#project-node-1").slideUp(2000).slideDown(2000);
    $("#project-node-2").slideUp(2000).slideDown(2000);
  });
});
