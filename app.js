const foods = [
  { id: 1, name: "Masala Dosa", description: "Crispy dosa with potato masala and chutney.", price: 45, icon: "🥞" },
  { id: 2, name: "Veg Fried Rice", description: "Rice tossed with fresh vegetables.", price: 60, icon: "🍚" },
  { id: 3, name: "Idli (2 pieces)", description: "Soft idlis served with sambar.", price: 25, icon: "🥣" },
  { id: 4, name: "Paneer Sandwich", description: "Grilled sandwich with spiced paneer.", price: 50, icon: "🥪" },
  { id: 5, name: "Fresh Lime Juice", description: "Refreshing lime drink.", price: 20, icon: "🍋" },
  { id: 6, name: "Veg Meals", description: "A simple and filling lunch meal.", price: 80, icon: "🍛" }
];

let cart = JSON.parse(localStorage.getItem("canteenCart") || "[]");
const menu = document.getElementById("menu");

function renderMenu() {
  menu.innerHTML = foods.map(food => `
    <article class="food-card">
      <div class="food-icon" aria-hidden="true">${food.icon}</div>
      <h3>${food.name}</h3>
      <p>${food.description}</p>
      <div class="card-bottom">
        <span class="price">₹${food.price}</span>
        <button class="add" data-id="${food.id}">Add to cart</button>
      </div>
    </article>`).join("");
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cartCount").textContent = `${count} item${count === 1 ? "" : "s"}`;
  document.getElementById("total").textContent = `₹${total}`;
  document.getElementById("placeOrder").disabled = cart.length === 0;

  container.innerHTML = cart.length ? cart.map(item => `
    <div class="cart-line">
      <div><strong>${item.name}</strong><br><small>₹${item.price} × ${item.qty}</small></div>
      <div><strong>₹${item.price * item.qty}</strong>
      <button class="remove" data-remove="${item.id}" aria-label="Remove ${item.name}">Remove</button></div>
    </div>`).join("") : '<p class="empty">Your cart is empty.</p>';
  localStorage.setItem("canteenCart", JSON.stringify(cart));
}

menu.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const food = foods.find(item => item.id === Number(button.dataset.id));
  const existing = cart.find(item => item.id === food.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...food, qty: 1 });
  renderCart();
  document.getElementById("message").textContent = `${food.name} added to cart.`;
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart = cart.filter(item => item.id !== Number(button.dataset.remove));
  renderCart();
  document.getElementById("message").textContent = "Item removed.";
});

document.getElementById("placeOrder").addEventListener("click", () => {
  const orderId = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("message").textContent = `Demo order #${orderId} placed! Please pay at the canteen counter.`;
  cart = [];
  renderCart();
});

function updateNetworkStatus() {
  const status = document.getElementById("networkStatus");
  status.textContent = navigator.onLine ? "● Online" : "● Offline – cached menu available";
}
window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);

renderMenu();
renderCart();
updateNetworkStatus();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.error("Service worker registration failed:", error));
  });
}
