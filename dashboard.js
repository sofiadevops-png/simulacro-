const API_ORDERS = "http://localhost:4000/orders";
const API_USERS  = "http://localhost:4000/users";

const user = JSON.parse(localStorage.getItem("user"));

/* 🔐 PROTECCIÓN */
if (!user || user.role !== "admin") {
  window.location.href = "/login/index.html";
}

/* 🚀 CARGAR DATA */
Promise.all([
  fetch(API_ORDERS).then(res => res.json()),
  fetch(API_USERS).then(res => res.json())
]).then(([orders, users]) => renderOrders(orders, users));

/* 🖥️ RENDER */
function renderOrders(orders, users) {
  const container = document.getElementById("ordersTable");

  if (!orders.length) {
    container.innerHTML = "<p>No hay pedidos</p>";
    return;
  }

  container.innerHTML = `
    <table class="table table-hover align-middle">
      <thead class="table-dark">
        <tr>
          <th>#</th>
          <th>Cliente</th>
          <th>Pedido</th>
          <th>Total</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        ${orders.map(order => {
          const customer = users.find(u => u.id === order.userId);

          return `
            <tr style="cursor:pointer"
              onclick='showOrderDetail(${JSON.stringify(order)}, ${JSON.stringify(customer)})'>
              <td>${order.id}</td>
              <td>${customer?.name || "Desconocido"}</td>
              <td>${order.items.map(i => `${i.name} x${i.qty}`).join(", ")}</td>
              <td>$${order.total}</td>
              <td>
                <span class="badge ${getStatusClass(order.status)}">
                  ${order.status}
                </span>
              </td>
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;
}

/* 🪟 MODAL */
function showOrderDetail(order, user) {
  const modal = document.getElementById("orderModal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <p><strong>Cliente:</strong> ${user?.name}</p>
    <p><strong>Email:</strong> ${user?.email}</p>
    <p><strong>Estado:</strong> ${order.status}</p>
    <hr>
    <ul>
      ${order.items.map(i => `<li>${i.name} x${i.qty}</li>`).join("")}
    </ul>
    <p><strong>Total:</strong> $${order.total}</p>
  `;

  modal.classList.remove("d-none");
}

function closeModal() {
  document.getElementById("orderModal").classList.add("d-none");
}

/* 🎨 ESTADOS */
function getStatusClass(status) {
  if (status === "pending") return "bg-warning";
  if (status === "completed") return "bg-success";
  if (status === "canceled") return "bg-danger";
}

/* 🚪 LOGOUT */
function logout() {
  localStorage.removeItem("user");
  window.location.href = "/login/index.html";
}