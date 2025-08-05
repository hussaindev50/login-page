import { auth, createUserWithEmailAndPassword } from "./firbase/firbase.js";

let email = document.querySelector("#email");
let password = document.querySelector("#pass");
let button = document.getElementById("button");

// Function to register user
function get(event) {
  event.preventDefault();  // ✅ Corrected casing

  createUserWithEmailAndPassword(auth, email.value.trim(), password.value.trim())
    .then((userCredential) => {
      const user = userCredential.user;
      console.log("User registered:", user.email);
      window.location.href = "login/login.html";  // ✅ Use href for navigation
    })
    .catch((error) => {
      console.log("Error:", error.code, error.message);
    });
}

// ✅ Add event listener to button
button.addEventListener("click", get);
