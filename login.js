const API = "http://localhost:4000/users";

/* 🔁 CAMBIOS DE VISTA */
function showRegister() {
  document.getElementById("loginBox").classList.add("d-none");
  document.getElementById("registerBox").classList.remove("d-none");
  document.getElementById("error").textContent = "";
}

function showLogin() {
  document.getElementById("registerBox").classList.add("d-none");
  document.getElementById("loginBox").classList.remove("d-none");
  document.getElementById("error").textContent = "";
}

/* 🔐 LOGIN */
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch(`${API}?email=${email}&password=${password}`)
    .then(res => res.json())
    .then(users => {
      if (users.length === 0) {
        document.getElementById("error").textContent = "Credenciales inválidas";
        return;
      }

      const user = users[0];
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        window.location.href = "/dashboard/index.html";
      } else {
        window.location.href = "/clientes/index.html";
      }
    });
}

/* 🧾 REGISTRO (SOLO USER) */
function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!name || !email || !password) {
    document.getElementById("error").textContent = "Completa todos los campos";
    return;
  }

  fetch(`${API}?email=${email}`)
    .then(res => res.json())
    .then(existing => {
      if (existing.length > 0) {
        document.getElementById("error").textContent = "El correo ya existe";
        return;
      }

      const newUser = {
        name,
        email,
        password,
        role: "user"
      };

      fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      })
        .then(res => res.json())
        .then(user => {
          localStorage.setItem("user", JSON.stringify(user));
          window.location.href = "/clientes/index.html";
        });
    });
}