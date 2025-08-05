import {
  auth, signOut, collection, addDoc,
  getFirestore,
  db,
  onSnapshot,
  query
} from "../firbase/firbase.js";
const logut = document.getElementById("logut")


function deleteuser() {
  const user = auth.currentUser;
  signOut(auth)
    .then(() => {
      console.log("User signed out");


      window.location = "login.html"

    })
    .catch((error) => {
      console.error("Sign out error", error);
    });

}
logut.addEventListener('click', deleteuser)



// Get elements
const logoutBtn = document.getElementById("logut");
const product = document.getElementById("product");
const button1 = document.getElementById("button1");
const input1 = document.querySelector(".input1");
const input2 = document.querySelector(".input2");
const input3 = document.querySelector(".input3");
const show = document.getElementById("show");

// Show inputs
function showInputs() {
  input1.classList.remove("hidden");
  input2.classList.remove("hidden");
  input3.classList.remove("hidden");
  button1.classList.remove("hidden");
}

// Create card from input values
async function addProduct() {
  const name = input1.value.trim();
  const desc = input2.value.trim();
  const price = input3.value.trim();
  console.log(name, desc, price);

  if (name === "" || desc === "" || price === "") {
    alert("Please fill all fields");
    return;
  }



  try {
    const docRef = await addDoc(collection(db, "users"), {
      name,
      desc,
      price
    });
    // Reset and hide form
    input1.value = "";
    input2.value = "";
    input3.value = "";
    input1.classList.add("hidden");
    input2.classList.add("hidden");
    input3.classList.add("hidden");
    button1.classList.add("hidden");
    console.log("Document written with ID: ");
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

const getProducts = () => {
  show.innerHTML=''
  const q = query(collection(db, "users"));
  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const cities = [];
    querySnapshot.forEach((doc) => {
      const { name, desc, price } = doc.data();
      show.innerHTML += `
    <div class="card my-3" style="width: 18rem;">
      
      <div class="card-body">
        <h5 class="card-title">${name}</h5>
        <p class="card-text">${desc}</p>
        <p class="card-text"><strong>Price:</strong> Rs. ${price}</p>
        <a href="#" class="btn btn-primary">Buy Now</a>
      </div>
    </div>
  `;
    });
  });
}
getProducts();
// Event listeners
product.addEventListener("click", showInputs);
button1.addEventListener("click", addProduct);

// Logout button
logoutBtn.addEventListener("click", () => {
  alert("Logout clicked! (Firebase logic can go here)");
  // window.location = "login.html";
});
