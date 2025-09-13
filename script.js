// Sign Up
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Account created! You can now login.");
    window.location.href = "login.html";
  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("error").textContent = "Invalid credentials!";
    }
  });
}

// Dashboard - Fetch Products
const productTable = document.getElementById("productTable");
if (productTable) {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
      const tbody = productTable.querySelector("tbody");
      data.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${product.id}</td>
          <td>${product.title}</td>
          <td>${product.price}</td>
          <td>${product.category}</td>
          <td><img src="${product.image}" width="40"></td>
        `;
        tbody.appendChild(row);
      });
    });

  // Logout
  document.getElementById("logout").addEventListener("click", () => {
    window.location.href = "login.html";
  });
}
