const API_URL = "http://localhost:4000/orders";
const user = JSON.parse(localStorage.getItem("user"));

let cart = [];

/* 🛒 AGREGAR PRODUCTO */
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  renderOrder();
}

/* 🧾 RENDER PEDIDO */
function renderOrder() {
  const orderList = document.getElementById("orderList");
  const orderTotal = document.getElementById("orderTotal");

  orderList.innerHTML = "";

  cart.forEach(item => {
    orderList.innerHTML += `
      <div class="order-item d-flex justify-content-between">
        <span>${item.name} x${item.qty}</span>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `;
  });

  orderTotal.textContent = `$${calculateTotal().toFixed(2)}`;
}

/* 💰 TOTAL */
function calculateTotal() {
  return cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
}

/* ✅ CONFIRMAR ORDEN */
function confirmOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  const order = {
    items: cart,
    total: calculateTotal(),
    status: "pending",
    date: new Date().toISOString()
  };

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("orderStatus").textContent =
        "Order status: " + data.status;

      cart = [];
      renderOrder();
    });
}

function confirmOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  const order = {
    userId: user.id,
    items: cart,
    total: calculateTotal(),
    status: "pending",
    date: new Date().toISOString()
  };

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  })
    .then(res => res.json())
    .then(() => {
      cart = [];
      renderOrder();
      alert("Order created successfully ✅");

      // 👉 opcional: redirigir al perfil
      window.location.href = "profile.html";
    });
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "/login/index.html";
}