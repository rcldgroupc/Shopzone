const PRODUCTS = [
  {
    id: 1,
    name: "Smartphone X",
    category: "Electronics",
    price: 12999,
    old: 14999,
    emoji: "📱",
    tag: "BESTSELLER",
    rating: "4.8",
    reviews: 128,
    description: "A reliable everyday smartphone with a bright display, smooth performance and a clean modern design."
  },
  {
    id: 2,
    name: "NovaBook Laptop",
    category: "Electronics",
    price: 45999,
    old: 52999,
    emoji: "💻",
    tag: "POPULAR",
    rating: "4.7",
    reviews: 86,
    description: "A versatile laptop for study, creativity and everyday productivity."
  },
  {
    id: 3,
    name: "Studio Headphones",
    category: "Electronics",
    price: 1499,
    old: 1999,
    emoji: "🎧",
    tag: "GREAT VALUE",
    rating: "4.6",
    reviews: 214,
    description: "Comfortable everyday headphones for music, calls and focused listening."
  },
  {
    id: 4,
    name: "Smart Watch Pro",
    category: "Accessories",
    price: 2499,
    old: 3299,
    emoji: "⌚",
    tag: "TRENDING",
    rating: "4.5",
    reviews: 97,
    description: "A smart everyday companion with a stylish look and useful activity features."
  },
  {
    id: 5,
    name: "Classic T-Shirt",
    category: "Fashion",
    price: 599,
    old: 799,
    emoji: "👕",
    tag: "NEW",
    rating: "4.4",
    reviews: 63,
    description: "An easy-to-style wardrobe essential for relaxed everyday outfits."
  },
  {
    id: 6,
    name: "Urban Sneakers",
    category: "Fashion",
    price: 1999,
    old: 2499,
    emoji: "👟",
    tag: "POPULAR",
    rating: "4.7",
    reviews: 151,
    description: "Versatile casual sneakers designed for everyday comfort and style."
  },
  {
    id: 7,
    name: "Everyday Backpack",
    category: "Accessories",
    price: 999,
    old: 1299,
    emoji: "🎒",
    tag: "BESTSELLER",
    rating: "4.6",
    reviews: 72,
    description: "A practical backpack for daily essentials, classes and short trips."
  },
  {
    id: 8,
    name: "Glow Table Lamp",
    category: "Home",
    price: 799,
    old: 999,
    emoji: "💡",
    tag: "HOME PICK",
    rating: "4.5",
    reviews: 48,
    description: "A warm, simple table lamp to brighten up your desk or bedside."
  },
  {
    id: 9,
    name: "Wireless Speaker",
    category: "Electronics",
    price: 1799,
    old: 2299,
    emoji: "🔊",
    tag: "DEAL",
    rating: "4.5",
    reviews: 109,
    description: "A compact speaker for bringing your favourite playlists into the room."
  },
  {
    id: 10,
    name: "Travel Bottle",
    category: "Home",
    price: 399,
    old: 549,
    emoji: "🧴",
    tag: "ECO PICK",
    rating: "4.3",
    reviews: 39,
    description: "A reusable bottle that is easy to take along through the day."
  },
  {
    id: 11,
    name: "Classic Sunglasses",
    category: "Accessories",
    price: 899,
    old: 1199,
    emoji: "🕶️",
    tag: "TRENDING",
    rating: "4.4",
    reviews: 57,
    description: "A timeless accessory to finish a casual everyday look."
  },
  {
    id: 12,
    name: "Desk Organizer",
    category: "Home",
    price: 499,
    old: 699,
    emoji: "🗂️",
    tag: "SMART PICK",
    rating: "4.6",
    reviews: 34,
    description: "Keep your desk essentials neatly arranged and easy to find."
  }
];

const CATEGORIES = [
  {
    name: "Electronics",
    emoji: "📱",
    desc: "Tech for everyday life"
  },
  {
    name: "Fashion",
    emoji: "👕",
    desc: "Everyday style essentials"
  },
  {
    name: "Accessories",
    emoji: "⌚",
    desc: "Little things, big impact"
  },
  {
    name: "Home",
    emoji: "🏡",
    desc: "Make your space yours"
  }
];

const get = id => document.getElementById(id);

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

let cart = read("sz_cart", []);
let wishlist = read("sz_wishlist", []);
let orders = read("sz_orders", []);

let profile = read("sz_profile", {
  name: "",
  email: "",
  phone: ""
});

let activeCategory = "All";
let toastTimer;

const money = n =>
  "₹" + Number(n).toLocaleString("en-IN");

function persist() {
  localStorage.setItem("sz_cart", JSON.stringify(cart));
  localStorage.setItem("sz_wishlist", JSON.stringify(wishlist));
  localStorage.setItem("sz_orders", JSON.stringify(orders));
}

/* TOAST MESSAGE */

function toast(message) {
  const t = get("toast");

  t.textContent = message;
  t.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    t.classList.remove("show");
  }, 2200);
}

/* PRODUCT CARD */

function productCard(p) {

  const wished = wishlist.includes(p.id);

  return `
    <article class="product-card">

      <div class="product-visual" data-detail="${p.id}">

        <span class="product-tag">${p.tag}</span>

        <span class="product-emoji">
          ${p.emoji}
        </span>

        <button
          class="wish-btn ${wished ? "on" : ""}"
          data-wish="${p.id}"
          aria-label="Toggle wishlist">

          ${wished ? "♥" : "♡"}

        </button>

      </div>

      <div class="product-info">

        <p class="product-category">
          ${p.category}
        </p>

        <h3 data-detail="${p.id}">
          ${p.name}
        </h3>

        <div class="product-rating">
          ★★★★★
          <span>${p.rating} (${p.reviews})</span>
        </div>

        <div class="product-price">
          <b>${money(p.price)}</b>
          <del>${money(p.old)}</del>
        </div>

        <button
          class="add-btn"
          data-add="${p.id}">

          ＋ &nbsp; Add to cart

        </button>

      </div>

    </article>
  `;
}

/* EMPTY PAGE */

function emptyState(
  icon,
  title,
  desc,
  button = "Explore products",
  page = "shop"
) {

  return `
    <div class="empty-state">

      <span>${icon}</span>

      <h3>${title}</h3>

      <p>${desc}</p>

      <button
        class="btn btn-primary"
        data-page="${page}">

        ${button} →

      </button>

    </div>
  `;
}

/* CATEGORY RENDER */

function renderCategories(target) {

  get(target).innerHTML = CATEGORIES.map(c => `

    <button
      class="category-card"
      data-category="${c.name}">

      <span class="category-emoji">
        ${c.emoji}
      </span>

      <span>
        <b>${c.name}</b>
        <small>${c.desc}</small>
      </span>

      <span class="category-arrow">→</span>

    </button>

  `).join("");
}

/* HOME PAGE */

function renderHome() {

  get("featuredGrid").innerHTML =
    PRODUCTS.slice(0, 8).map(productCard).join("");

  renderCategories("homeCategories");
  renderCategories("allCategories");
}

/* SHOP PAGE */

function renderShop() {

  const q = get("searchInput")
    .value.trim().toLowerCase();

  let list = PRODUCTS.filter(p => {

    const categoryMatch =
      activeCategory === "All" ||
      p.category === activeCategory;

    const searchMatch =
      `${p.name} ${p.category} ${p.description}`
        .toLowerCase()
        .includes(q);

    return categoryMatch && searchMatch;
  });

  const sort = get("sortSelect").value;

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    list.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  get("filterPills").innerHTML =
    ["All", ...CATEGORIES.map(c => c.name)]
      .map(c => `

        <button
          class="filter-pill ${
            activeCategory === c ? "active" : ""
          }"
          data-filter="${c}">

          ${c}

        </button>

      `).join("");

  get("resultsLine").textContent =
    `Showing ${list.length} of ${PRODUCTS.length} products`;

  get("shopGrid").innerHTML = list.length
    ? list.map(productCard).join("")
    : emptyState(
        "⌕",
        "No products found",
        "Try another search term or category.",
        "Clear filters",
        "shop"
      );
}

/* DEALS PAGE */

function renderDeals() {

  get("dealsGrid").innerHTML =
    PRODUCTS
      .filter(p => p.old > p.price)
      .slice(0, 8)
      .map(productCard)
      .join("");
}

/* WISHLIST PAGE */

function renderWishlist() {

  const list = PRODUCTS.filter(p =>
    wishlist.includes(p.id)
  );

  get("wishlistGrid").innerHTML = list.length
    ? list.map(productCard).join("")
    : emptyState(
        "♡",
        "Your wishlist is waiting",
        "Tap the heart on a product to save it here."
      );
}

/* CART UPDATE */

function renderCart() {

  const count = cart.reduce(
    (s, i) => s + i.qty,
    0
  );

  const total = cart.reduce(
    (s, i) => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return s + p.price * i.qty;
    },
    0
  );

  get("cartBadge").textContent = count;

  get("wishBadge").textContent =
    wishlist.length;

  get("headerTotal").textContent =
    Number(total).toLocaleString("en-IN");

  get("drawerCount").textContent =
    `(${count})`;

  get("drawerTotal").textContent =
    money(total);

  get("drawerItems").innerHTML = cart.length

    ? cart.map(i => {

        const p = PRODUCTS.find(
          x => x.id === i.id
        );

        return `

          <div class="cart-row">

            <div class="cart-row-visual">
              ${p.emoji}
            </div>

            <div>

              <h4>${p.name}</h4>

              <p>${money(p.price)}</p>

              <div class="qty-control">

                <button
                  data-qty="${p.id}"
                  data-delta="-1">
                  −
                </button>

                <b>${i.qty}</b>

                <button
                  data-qty="${p.id}"
                  data-delta="1">
                  +
                </button>

              </div>

              <button
                class="remove-link"
                data-remove="${p.id}">

                Remove item

              </button>

            </div>

            <b>${money(p.price * i.qty)}</b>

          </div>

        `;

      }).join("")

    : emptyState(
        "🛒",
        "Your cart is empty",
        "Add a few products and they’ll appear here.",
        "Browse products",
        "shop"
      );
}

/* ORDERS PAGE */

function renderOrders() {

  get("ordersContent").innerHTML = orders.length

    ? orders.map(o => `

        <article class="order-card">

          <div class="order-top">

            <b>Order #${o.id}</b>

            <span class="status-chip">
              Demo placed
            </span>

          </div>

          <p>${o.date} · ${o.items.length} item(s)</p>

          <p>
            ${o.items.map(i =>
              `${i.name} × ${i.qty}`
            ).join(" · ")}
          </p>

          <strong>${money(o.total)}</strong>

        </article>

      `).join("")

    : emptyState(
        "▤",
        "No orders yet",
        "Your demo orders will be listed here after checkout."
      );
}

/* PAGE NAVIGATION */

function showPage(name) {

  const page = get("page-" + name);

  if (!page) return;

  document.querySelectorAll(".page")
    .forEach(p => p.classList.remove("active"));

  page.classList.add("active");

  document.querySelectorAll(".nav-item")
    .forEach(a => {
      a.classList.toggle(
        "active",
        a.dataset.page === name
      );
    });

  get("mainNav").classList.remove("open");

  if (name === "shop") renderShop();
  if (name === "deals") renderDeals();
  if (name === "wishlist") renderWishlist();
  if (name === "orders") renderOrders();

  if (name === "account") {

    get("profileName").value = profile.name;
    get("profileEmail").value = profile.email;
    get("profilePhone").value = profile.phone;

  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* OPEN CART */

function openCart() {

  renderCart();

  get("cartDrawer").classList.add("open");

  get("drawerBackdrop").classList.add("show");
}

/* CLOSE CART */

function closeCart() {

  get("cartDrawer").classList.remove("open");

  get("drawerBackdrop").classList.remove("show");
}

/* ADD TO CART */

function addCart(id) {

  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({
      id,
      qty: 1
    });
  }

  persist();
  renderCart();

  toast(
    PRODUCTS.find(p => p.id === id).name +
    " added to cart"
  );
}

/* WISHLIST */

function toggleWish(id) {

  wishlist = wishlist.includes(id)
    ? wishlist.filter(x => x !== id)
    : [...wishlist, id];

  persist();
  renderCart();
  renderHome();

  if (get("page-wishlist").classList.contains("active")) {
    renderWishlist();
  }

  toast(
    wishlist.includes(id)
      ? "Saved to wishlist"
      : "Removed from wishlist"
  );
}

/* PRODUCT DETAILS */

function showDetail(id) {

  const p = PRODUCTS.find(x => x.id === id);

  get("modalContent").innerHTML = `

    <div class="detail-layout">

      <div class="detail-visual">
        ${p.emoji}
      </div>

      <div class="detail-copy">

        <span class="eyebrow">
          ${p.category.toUpperCase()} · ${p.tag}
        </span>

        <h2>${p.name}</h2>

        <div class="product-rating">
          ★★★★★
          <span>${p.rating} · ${p.reviews} reviews</span>
        </div>

        <div class="product-price">
          <b>${money(p.price)}</b>
          <del>${money(p.old)}</del>
        </div>

        <p>${p.description}</p>

        <p>
          ✓ Selected ShopZone demo product<br>
          ✓ Add to cart and manage quantity<br>
          ✓ Saved locally on this device
        </p>

        <div class="detail-actions">

          <button
            class="btn btn-primary"
            data-add="${p.id}">

            Add to cart

          </button>

          <button
            class="btn btn-light"
            data-wish="${p.id}">

            ${wishlist.includes(id) ? "♥ Saved" : "♡ Wishlist"}

          </button>

        </div>

      </div>

    </div>

  `;

  get("modalBackdrop").classList.add("show");
}

function closeModal() {

  get("modalBackdrop").classList.remove("show");
}

/* CHECKOUT PAGE */

function checkoutView() {

  if (!cart.length) {
    toast("Your cart is empty");
    return;
  }

  closeCart();

  const total = cart.reduce(
    (s, i) => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return s + p.price * i.qty;
    },
    0
  );

  const app = get("app");

  const old = get("page-checkout");

  if (old) old.remove();

  document.querySelectorAll(".page")
    .forEach(p => p.classList.remove("active"));

  const section = document.createElement("section");

  section.className = "page container active";
  section.id = "page-checkout";

  section.innerHTML = `

    <div class="page-title">

      <div>
        <span class="eyebrow">ALMOST THERE</span>
        <h1>Checkout</h1>
        <p class="muted">
          Review your demo order details.
        </p>
      </div>

      <button
        class="btn btn-light"
        data-page="shop">

        ← Back to shop

      </button>

    </div>

    <div class="checkout-layout">

      <form class="panel checkout-form" id="checkoutForm">

        <h2>Delivery information</h2>

        <p class="muted">
          Use sample details. No real order or payment will be made.
        </p>

        <div class="field-grid">

          <label>
            Full name *
            <input
              required
              name="name"
              value="${escapeAttr(profile.name)}"
              placeholder="Your full name">
          </label>

          <label>
            Phone number *
            <input
              required
              name="phone"
              type="tel"
              value="${escapeAttr(profile.phone)}"
              placeholder="10-digit mobile number"
              pattern="[0-9+() -]{8,16}">
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              value="${escapeAttr(profile.email)}"
              placeholder="you@example.com">
          </label>

          <label>
            PIN code *
            <input
              required
              name="pin"
              inputmode="numeric"
              pattern="[0-9]{6}"
              placeholder="6-digit PIN code">
          </label>

        </div>

        <label>
          Full address *
          <textarea
            required
            name="address"
            placeholder="House / street / area">
          </textarea>
        </label>

        <label>
          City / town *
          <input
            required
            name="city"
            placeholder="Your city">
        </label>

        <label>
          Payment method
          <select name="payment">
            <option>Cash on delivery (demo)</option>
            <option>Pay later (demo only)</option>
          </select>
        </label>

        <div class="notice">
          Demo checkout only. Do not enter sensitive personal
          or payment information. This project does not contact
          a delivery service or payment provider.
        </div>

        <button class="btn btn-primary" type="submit">
          Place demo order →
        </button>

      </form>

      <aside class="panel checkout-summary">

        <h2>Order summary</h2>

        ${cart.map(i => {

          const p = PRODUCTS.find(x => x.id === i.id);

          return `
            <div class="summary-line">
              <span>${p.name} × ${i.qty}</span>
              <b>${money(p.price * i.qty)}</b>
            </div>
          `;

        }).join("")}

        <div class="summary-line">
          <span>Delivery</span>
          <b>Free</b>
        </div>

        <div class="summary-line total">
          <span>Total</span>
          <b>${money(total)}</b>
        </div>

      </aside>

    </div>

  `;

  app.appendChild(section);

  section.scrollIntoView({
    behavior: "smooth"
  });

  section.querySelector("form")
    .addEventListener("submit", e => {

      e.preventDefault();

      const data = Object.fromEntries(
        new FormData(e.target)
      );

      const items = cart.map(i => ({
        id: i.id,
        qty: i.qty,
        name: PRODUCTS.find(p => p.id === i.id).name
      }));

      orders.unshift({
        id: Date.now().toString().slice(-8),
        date: new Date().toLocaleString("en-IN"),
        items,
        total
      });

      profile = {
        name: data.name,
        email: data.email,
        phone: data.phone
      };

      localStorage.setItem(
        "sz_profile",
        JSON.stringify(profile)
      );

      cart = [];

      persist();
      section.remove();

      renderCart();
      renderOrders();

      showPage("orders");

      toast("Demo order placed successfully");

    });
}

/* SAFE INPUT ATTRIBUTE */

function escapeAttr(s) {

  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

/* ALL BUTTON CLICK EVENTS */

document.addEventListener("click", e => {

  const page = e.target.closest("[data-page]");

  if (page) {

    e.preventDefault();
    showPage(page.dataset.page);
    return;

  }

  const category = e.target.closest("[data-category]");

  if (category) {

    activeCategory = category.dataset.category;

    showPage("shop");
    return;

  }

  const filter = e.target.closest("[data-filter]");

  if (filter) {

    activeCategory = filter.dataset.filter;

    renderShop();
    return;

  }

  const add = e.target.closest("[data-add]");

  if (add) {

    addCart(Number(add.dataset.add));
    return;

  }

  const wish = e.target.closest("[data-wish]");

  if (wish) {

    toggleWish(Number(wish.dataset.wish));
    return;

  }

  const detail = e.target.closest("[data-detail]");

  if (detail) {

    showDetail(Number(detail.dataset.detail));
    return;

  }

  const qty = e.target.closest("[data-qty]");

  if (qty) {

    const item = cart.