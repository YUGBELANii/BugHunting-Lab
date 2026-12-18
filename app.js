const products = [
  { id: 1, name: "Classic Chai", category: "drink", price: 15, stock: 12, icon: "☕", description: "A warm cup of everyday comfort." },
  { id: 2, name: "Cold Coffee", category: "drink", price: 85, stock: 0, icon: "🥤", description: "Chilled coffee with a creamy finish." },
  { id: 3, name: "Veg Sandwich", category: "food", price: 65, stock: 8, icon: "🥪", description: "Toasted bread with a crunchy filling." },
  { id: 4, name: "Cheese Pizza", category: "food", price: 149, stock: 5, icon: "🍕", description: "A personal-sized cheesy classic." },
  { id: 5, name: "Canvas Tote", category: "gear", price: 199, stock: 4, icon: "👜", description: "A reusable bag for daily errands." },
  { id: 6, name: "Pocket Notebook", category: "gear", price: 49, stock: 20, icon: "📓", description: "A small place for big ideas." }
];

const cart = {};
const productRoot = document.querySelector("#products");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const cartPanel = document.querySelector("#cart-panel");
const toast = document.querySelector("#toast");

function money(value) {
  return "₹" + Number(value).toFixed(2);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderProducts() {
  const query = searchInput.value.trim();
  const category = categorySelect.value;
  const visible = products.filter(product => {
    const matchesText = product.name.includes(query);
    const matchesCategory = category === "all" || product.category === category;
    return matchesText && matchesCategory;
  });

  document.querySelector("#result-summary").textContent = visible.length + " products found";
  productRoot.innerHTML = visible.map(product => {
    const unavailable = product.stock < 1;
    return `
      <article class="product-card">
        <span class="product-icon" aria-hidden="true">${product.icon}</span>
        <h3>${product.name}</h3>
        <p class="description">${product.description}</p>
        <div class="product-bottom">
          <div><div class="price">${money(product.price)}</div>
            <small class="stock ${unavailable ? "out" : ""}">${unavailable ? "Out of stock" : product.stock + " available"}</small>
          </div>
          <button class="primary-button" data-add="${product.id}" ${unavailable ? "disabled" : ""}>Add</button>
        </div>
      </article>`;
  }).join("");
}

function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const total = entries.reduce((sum, [id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return sum + product.price * quantity;
  }, 0);

  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-total").textContent = money(total);
  document.querySelector("#cart-items").innerHTML = entries.length ? entries.map(([id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return `
      <div class="cart-row">
        <div><strong>${product.name}</strong><small>${money(product.price)} each</small></div>
        <div class="qty-controls">
          <button type="button" data-change="${id}" data-delta="-1" aria-label="Decrease ${product.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-change="${id}" data-delta="1" aria-label="Increase ${product.name}">+</button>
        </div>
      </div>`;
  }).join("") : '<p class="muted">Your cart is empty.</p>';
}

productRoot.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.add));
  cart[product.id] = (cart[product.id] || 0) + 1;
  renderCart();
  showToast(product.name + " added");
});

document.querySelector("#cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const id = button.dataset.change;
  cart[id] = (cart[id] || 0) + Number(button.dataset.delta);
  if (cart[id] === 0) delete cart[id];
  renderCart();
});

document.querySelector("#cart-toggle").addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
});
document.querySelector("#close-cart").addEventListener("click", () => {
  cartPanel.hidden = true;
});
document.querySelector("#checkout").addEventListener("click", () => {
  const total = Object.entries(cart).reduce((sum, [id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return sum + product.price * quantity;
  }, 0);
  const message = document.querySelector("#cart-message");
  if (total === 0) {
    message.textContent = "Add an item before checking out.";
    return;
  }
  message.textContent = "Demo checkout complete. Your total is " + money(total) + ".";
  Object.keys(cart).forEach(id => delete cart[id]);
  renderCart();
});

searchInput.addEventListener("input", renderProducts);
categorySelect.addEventListener("change", renderProducts);

renderProducts();
renderCart();
