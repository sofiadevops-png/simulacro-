const API_URL = "http://localhost:4000/orders";
const user = JSON.parse(localStorage.getItem("user"));

document.addEventListener("DOMContentLoaded", loadOrders);

function loadOrders() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => renderOrders(data));
}

function renderOrders(orders) {
  const table = document.getElementById("ordersTable");
  table.innerHTML = "";

  if (orders.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-muted">
          You have no orders yet
        </td>
      </tr>
    `;
    return;
  }

  orders.forEach(order => {
    table.innerHTML += `
      <tr>
        <td>#${order.id}</td>
        <td>${formatDate(order.date)}</td>
        <td>$${order.total.toFixed(2)}</td>
        <td>
          <span class="badge ${statusClass(order.status)}">
            ${order.status}
          </span>
        </td>
      </tr>
    `;
  });
}

function statusClass(status) {
  switch (status) {
    case "pending":
      return "bg-warning text-dark";
    case "cancelled":
      return "bg-danger";
    case "delivered":
      return "bg-success";
    default:
      return "bg-secondary";
  }
}

function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

if (!user) {
  window.location.href = "/login/index.html";
}

fetch(`${API_URL}?userId=${user.id}`)
  .then(res => res.json())
  .then(orders => renderOrders(orders));

function renderOrders(orders) {
  const container = document.getElementById("ordersList");
  container.innerHTML = "";

  if (orders.length === 0) {
    container.innerHTML = "<p>No orders yet 😢</p>";
    return;
  }

  orders.forEach(order => {
    const itemsHTML = order.items
      .map(i => `<li>${i.name} x${i.qty}</li>`)
      .join("");

    container.innerHTML += `
      <div class="card mb-3 p-3">
        <div class="d-flex justify-content-between">
          <strong>Order #${order.id}</strong>
          <span class="badge ${getStatusClass(order.status)}">
            ${order.status}
          </span>
        </div>

        <ul class="mt-2">${itemsHTML}</ul>

        <div class="d-flex justify-content-between fw-bold">
          <span>Total:</span>
          <span>$${order.total.toFixed(2)}</span>
        </div>

        <small class="text-muted">
          ${new Date(order.date).toLocaleString()}
        </small>
      </div>
    `;
  });
}

function getStatusClass(status) {
  if (status === "pending") return "bg-warning";
  if (status === "completed") return "bg-success";
  if (status === "canceled") return "bg-danger";
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "/login/index.html";
}