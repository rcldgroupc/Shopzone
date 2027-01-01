const products = [
  {
    id: 1,
    name: "Smartphone",
    category: "Electronics",
    price: 12999,
    image: "📱"
  },
  {
    id: 2,
    name: "Laptop",
    category: "Electronics",
    price: 45999,
    image: "💻"
  },
  {
    id: 3,
    name: "Headphones",
    category: "Electronics",
    price: 1499,
    image: "🎧"
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Accessories",
    price: 2499,
    image: "⌚"
  },
  {
    id: 5,
    name: "T-Shirt",
    category: "Fashion",
    price: 599,
    image: "👕"
  },
  {
    id: 6,
    name: "Shoes",
    category: "Fashion",
    price: 1999,
    image: "👟"
  },
  {
    id: 7,
    name: "Backpack",
    category: "Accessories",
    price: 999,
    image: "🎒"
  },
  {
    id: 8,
    name: "Table Lamp",
    category: "Home",
    price: 799,
    image: "💡"
  }
];

let cart = JSON.parse(
  localStorage.getItem("shopCart") || "[]"
);

let currentCategory = "All";

const productGrid =
  document.getElementById("productGrid");

function renderProducts() {

  const search = document
    .getElementById("search")
    .value.toLowerCase();

  const filtered = products.filter(p => {

    const matchSearch =
      p.name.toLowerCase().includes(search);

    const matchCategory =
      currentCategory === "All" ||
      p.category === currentCategory;

    return matchSearch && matchCategory;
  });

  document.getElementById("productCount")
    .textContent = filtered.length + " Products";

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<div class="empty-products">No products found!</div>';
    return;
  }

  productGrid.innerHTML = filtered.map(p => `
    <div class="product-card">

      <div class="product-image">
        ${p.image}
      </div>

      <div class="product-info">

        <h3>${p.name}</h3>

        <p class="product-category">
          ${p.category}
        </p>

        <p class="price">
          ₹${p.price.toLocaleString("en-IN")}
        </p>

        <button class="add-btn"
          onclick="addToCart(${p.id})">
          Add to Cart
        </button>

      </div>
    </div>
  `).join("");
}

function filterCategory(category) {
  currentCategory = category;
  renderProducts();
}

document.getElementById("search")
  .addEventListener("input", renderProducts);

function saveCart() {
  localStorage.setItem(
    "shopCart",
    JSON.stringify(cart)
  );
}

function addToCart(id) {

  const product = products.find(p => p.id === id);

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  updateCart();

  alert(product.name + " added to cart!");
}

function updateCart() {

  const cartItems = document.getElementById("cartItems");

  let total = 0;
  let count = 0;

  cart = cart.filter(item =>
    products.some(p => p.id === item.id)
  );

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty">Your cart is empty!</p>';
  }

  cart.forEach(item => {

    const product = products.find(
      p => p.id === item.id
    );

    total += product.price * item.quantity;
    count += item.quantity;

    const div = document.createElement("div");

    div.className = "cart-item";

    const details = document.createElement("div");

    const title = document.createElement("h4");
    title.textContent = product.image + " " + product.name;

    const price = document.createElement("p");
    price.textContent =
      "₹" + product.price.toLocaleString("en-IN");

    const quantity = document.createElement("div");
    quantity.className = "quantity";

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.onclick = () => changeQuantity(item.id, -1);

    const number = document.createElement("span");
    number.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.onclick = () => changeQuantity(item.id, 1);

    quantity.append(minus, number, plus);

    details.append(title, price, quantity);

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "Remove";
    remove.onclick = () => removeItem(item.id);

    div.append(details, remove);
    cartItems.appendChild(div);

  });

  document.getElementById("cartCount").textContent = count;

  document.getElementById("cartTotal").textContent =
    total.toLocaleString("en-IN");

  saveCart();
}

function changeQuantity(id, amount) {

  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  updateCart();
}

function removeItem(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();
}

function openCart() {

  document.getElementById("cartPanel")
    .classList.add("active");

  document.getElementById("cartOverlay")
    .classList.add("active");

}

function closeCart() {

  document.getElementById("cartPanel")
    .classList.remove("active");

  document.getElementById("cartOverlay")
    .classList.remove("active");

}

function checkout() {

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let total = cart.reduce((sum, item) => {

    const product = products.find(
      p => p.id === item.id
    );

    return sum + product.price * item.quantity;

  }, 0);

  const confirmed = confirm(
    "Demo Checkout\n\nTotal Amount: ₹" +
    total.toLocaleString("en-IN") +
    "\n\nPlace this demo order?"
  );

  if (confirmed) {

    cart = [];

    saveCart();
    updateCart();
    closeCart();

    alert("Demo order completed successfully!");

  }
}

// Initial Loading
renderProducts();
updateCart();