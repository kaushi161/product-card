// ====== PRODUCTS & CART ======
let products = JSON.parse(localStorage.getItem("products")) || [
  { id: Date.now(), name: "Wireless Headphones", description: "High-quality sound and long battery life.", price: 49.99, image: "assets/images/headphone.png" },
  { id: Date.now() + 1, name: "Smart Watch", description: "Track your fitness and stay connected.", price: 79.99, image: "assets/images/watch.png" },
  { id: Date.now() + 2, name: "Bluetooth Speaker", description: "Compact, powerful, and portable sound.", price: 39.99, image: "assets/images/speacker.jfif" },
  { id: Date.now() + 3, name: "Gaming Mouse", description: "Precision performance with RGB lighting.", price: 29.99, image: "assets/images/mouse.jfif" },
  { id: Date.now() + 4, name: "Laptop Stand", description: "Ergonomic aluminum design.", price: 24.99, image: "assets/images/laptop.jfif" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ====== DOM ELEMENTS ======
const container = document.getElementById("productContainer");
const cartCountEl = document.getElementById("cartCount");
const countEl = document.getElementById("count");

const nameEl = document.getElementById("name");
const descEl = document.getElementById("description");
const priceEl = document.getElementById("price");
const imgEl = document.getElementById("image");
const editIdEl = document.getElementById("editId");

// ====== LOCAL STORAGE ======
function saveLocal() {
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ====== RENDER PRODUCTS ======
function renderProducts(list = products) {
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.image}">
        <div class="product-info">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <p class="price">$${p.price}</p>
          <div class="actions">
            <button class="edit" onclick="editProduct(${p.id})">Update</button>
            <button class="delete" onclick="deleteProduct(${p.id})">Delete</button>
            <button class="cart-btn" onclick="addToCart(${p.id})">Add 🛒</button>
          </div>
        </div>
      </div>`;
  });
  countEl.textContent = "Total Products: " + products.length;
}

// ====== ADD OR UPDATE PRODUCT ======
function saveProduct() {
  if (!nameEl.value || !descEl.value || !priceEl.value || !imgEl.value) { alert("Fill all fields"); return; }
  const id = editIdEl.value;
  if (id) {
    const i = products.findIndex(p => p.id == id);
    products[i] = { id: products[i].id, name: nameEl.value, description: descEl.value, price: parseFloat(priceEl.value), image: imgEl.value };
  } else {
    products.push({ id: Date.now(), name: nameEl.value, description: descEl.value, price: parseFloat(priceEl.value), image: imgEl.value });
  }
  clearForm();
  saveLocal();
  renderProducts();
}

// ====== EDIT PRODUCT ======
function editProduct(id) {
  const p = products.find(x => x.id === id);
  editIdEl.value = p.id;
  nameEl.value = p.name;
  descEl.value = p.description;
  priceEl.value = p.price;
  imgEl.value = p.image;
}

// ====== DELETE PRODUCT ======
function deleteProduct(id) {
  if (confirm("Delete product?")) {
    products = products.filter(p => p.id !== id);
    saveLocal();
    renderProducts();
  }
}

// ====== SEARCH ======
function searchProduct(txt) {
  renderProducts(products.filter(p => p.name.toLowerCase().includes(txt.toLowerCase())));
}

// ====== CART ======
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else {
    const p = products.find(p => p.id === id);
    cart.push({ ...p, qty: 1 });
  }
  updateCart();
}

function updateCart() {
  cartCountEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
  saveLocal();
  renderCart();
}

function renderCart() {
  const box = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!box || !totalEl) return;
  box.innerHTML = "";
  let total = 0;

  cart.forEach((c, i) => {
    total += c.price * c.qty;
    box.innerHTML += `
      <div class="cart-item">
        <img src="${c.image}" class="cart-img">
        <div class="cart-info">
          <p>${c.name}</p>
          <p>$${c.price} x ${c.qty}</p>
          <div class="qty-controls">
            <button onclick="changeQty(${c.id}, -1)">-</button>
            <span>${c.qty}</span>
            <button onclick="changeQty(${c.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-btn" onclick="removeCartItem(${c.id})">X</button>
      </div>
    `;
  });

  totalEl.textContent = "Total: $" + total.toFixed(2);
}

// ====== CHANGE QUANTITY ======
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

// ====== REMOVE CART ITEM ======
function removeCartItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function openCart() { document.getElementById("cartModal").style.display = "flex"; renderCart(); }
function closeCart() { document.getElementById("cartModal").style.display = "none"; }

function clearForm() { nameEl.value = descEl.value = priceEl.value = imgEl.value = ""; editIdEl.value = ""; }

// ====== INIT ======
updateCart();
renderProducts();
