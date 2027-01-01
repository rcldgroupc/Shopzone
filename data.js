const PRODUCTS = [
  {
    id: 1,
    name: "Galaxy Pro 5G Smartphone (128GB)",
    brand: "NovaTech",
    category: "Electronics",
    price: 14999,
    mrp: 19999,
    rating: 4.6,
    reviewsCount: 128,
    image: "📱",
    bg: "#dbeafe",
    badge: "Bestseller",
    stock: 15,
    variants: [
      { name: "Ocean Blue", bg: "#dbeafe" },
      { name: "Midnight Black", bg: "#e2e8f0" },
      { name: "Mint Green", bg: "#dcfce7" }
    ],
    description: "6.6-inch 120Hz AMOLED display, 50MP OIS camera, 5000mAh battery with 33W fast charging.",
    specs: [
      "8GB RAM | 128GB Internal Storage",
      "6.6\" FHD+ 120Hz AMOLED Display",
      "50MP + 8MP Dual Rear Camera",
      "5000mAh Battery with 33W Fast Charger",
      "1 Year Brand Warranty"
    ],
    defaultReviews: [
      { user: "Rahul Das", rating: 5, comment: "Battery backup ও ক্যামেরা দুটোই অসাধারণ!", date: "12 Dec 2026" },
      { user: "Priya Sen", rating: 4, comment: "এই দামে দারুণ 5G ফোন।", date: "18 Dec 2026" }
    ]
  },
  {
    id: 2,
    name: "UltraBook Air 14 Laptop (Intel i5, 16GB)",
    brand: "AeroBook",
    category: "Electronics",
    price: 46999,
    mrp: 58999,
    rating: 4.8,
    reviewsCount: 84,
    image: "💻",
    bg: "#e0e7ff",
    badge: "Top Rated",
    stock: 7,
    variants: [
      { name: "Silver Frost", bg: "#e0e7ff" },
      { name: "Space Grey", bg: "#cbd5e1" }
    ],
    description: "Slim metal body laptop built for coding, office work, and entertainment with 512GB NVMe SSD.",
    specs: [
      "16GB DDR4 RAM | 512GB NVMe SSD",
      "14-inch Anti-Glare IPS Full HD Screen",
      "Backlit Keyboard & Fingerprint Unlock",
      "Up to 10 Hours Battery Life",
      "Windows 11 Pre-installed"
    ],
    defaultReviews: [
      { user: "Arjun Roy", rating: 5, comment: "কোডিং আর মাল্টিটাস্কিংয়ের জন্য সেরা ল্যাপটপ।", date: "10 Dec 2026" }
    ]
  },
  {
    id: 3,
    name: "BassBoost ANC Wireless Headphones",
    brand: "SoundCoreX",
    category: "Electronics",
    price: 1699,
    mrp: 3499,
    rating: 4.5,
    reviewsCount: 240,
    image: "🎧",
    bg: "#fae8ff",
    badge: "51% Off",
    stock: 25,
    variants: [
      { name: "Royal Purple", bg: "#fae8ff" },
      { name: "Matte Black", bg: "#e2e8f0" },
      { name: "Crimson Red", bg: "#fee2e2" }
    ],
    description: "Active Noise Cancellation with 40mm dynamic drivers and 45 hours continuous playback.",
    specs: [
      "Active Noise Cancellation (ANC)",
      "45 Hours Playback on Single Charge",
      "Bluetooth 5.3 with Dual Pairing",
      "Type-C Fast Charge (10 min = 5 hrs)",
      "Soft Memory Foam Ear Cushions"
    ],
    defaultReviews: [
      { user: "Sourav M.", rating: 5, comment: "সাউন্ড কোয়ালিটি এবং বেস দারুণ!", date: "20 Dec 2026" }
    ]
  },
  {
    id: 4,
    name: "FitPulse AMOLED Smart Watch",
    brand: "ChronoFit",
    category: "Accessories",
    price: 2299,
    mrp: 4999,
    rating: 4.4,
    reviewsCount: 195,
    image: "⌚",
    bg: "#fef3c7",
    badge: "Hot Deal",
    stock: 30,
    variants: [
      { name: "Gold Edition", bg: "#fef3c7" },
      { name: "Classic Black", bg: "#e2e8f0" },
      { name: "Sky Blue", bg: "#e0f2fe" }
    ],
    description: "Bluetooth calling smartwatch with heart rate, SpO2 monitor, 100+ sports modes, and IP68 water resistance.",
    specs: [
      "1.43\" Always-On AMOLED Display",
      "Bluetooth Calling & Voice Assistant",
      "24/7 Heart Rate & Sleep Tracking",
      "IP68 Water & Dust Resistant",
      "7 Days Typical Battery Life"
    ],
    defaultReviews: [
      { user: "Ananya B.", rating: 4, comment: "ডিসপ্লে খুব উজ্জ্বল, রোদেও পরিষ্কার দেখা যায়।", date: "15 Dec 2026" }
    ]
  },
  {
    id: 5,
    name: "Premium Cotton Oversized T-Shirt",
    brand: "UrbanThread",
    category: "Fashion",
    price: 549,
    mrp: 1199,
    rating: 4.3,
    reviewsCount: 310,
    image: "👕",
    bg: "#dcfce7",
    badge: "Trending",
    stock: 50,
    variants: [
      { name: "Sage Green (M)", bg: "#dcfce7" },
      { name: "Navy Blue (L)", bg: "#dbeafe" },
      { name: "Charcoal (XL)", bg: "#e2e8f0" }
    ],
    description: "100% combed bio-washed 240 GSM pure cotton oversized t-shirt for all-day comfort.",
    specs: [
      "100% Pure Combed Cotton (240 GSM)",
      "Breathable & Soft Bio-Washed Fabric",
      "Relaxed Drop-Shoulder Fit",
      "Machine Washable | No Shrinkage"
    ],
    defaultReviews: [
      { user: "Sayan K.", rating: 5, comment: "কাপড়ের কোয়ালিটি খুব নরম ও আরামদায়ক।", date: "22 Dec 2026" }
    ]
  },
  {
    id: 6,
    name: "AirStride Pro Running Shoes",
    brand: "Velocity",
    category: "Fashion",
    price: 1899,
    mrp: 3599,
    rating: 4.7,
    reviewsCount: 162,
    image: "👟",
    bg: "#ffedd5",
    badge: "Top Pick",
    stock: 18,
    variants: [
      { name: "Electric Orange (UK 8)", bg: "#ffedd5" },
      { name: "Ocean Blue (UK 9)", bg: "#dbeafe" },
      { name: "Stealth Black (UK 10)", bg: "#e2e8f0" }
    ],
    description: "Ultra-lightweight breathable mesh running shoes with cushioned EVA sole for gym and daily runs.",
    specs: [
      "Breathable Knit Mesh Upper",
      "High-Rebound Cushioned Sole",
      "Anti-Slip Rubber Grip Outsole",
      "Lightweight Design (240g per shoe)"
    ],
    defaultReviews: [
      { user: "Dipak G.", rating: 5, comment: "খুব হালকা, দৌড়ানোর জন্য পারফেক্ট।", date: "19 Dec 2026" }
    ]
  },
  {
    id: 7,
    name: "Waterproof Laptop Travel Backpack (32L)",
    brand: "TrailGear",
    category: "Accessories",
    price: 1099,
    mrp: 2299,
    rating: 4.6,
    reviewsCount: 112,
    image: "🎒",
    bg: "#fee2e2",
    badge: "Value Buy",
    stock: 22,
    variants: [
      { name: "Ruby Red", bg: "#fee2e2" },
      { name: "Slate Grey", bg: "#e2e8f0" }
    ],
    description: "Spacious 32L water-resistant backpack with padded 15.6-inch laptop sleeve and USB charging port.",
    specs: [
      "32L Capacity with 3 Main Compartments",
      "Padded Laptop Compartment (Up to 15.6\")",
      "Water-Resistant Polyester Fabric",
      "Built-in External USB Charging Port"
    ],
    defaultReviews: [
      { user: "Neha P.", rating: 5, comment: "কলেজ ও অফিসের জন্য দারুণ ব্যাগ।", date: "14 Dec 2026" }
    ]
  },
  {
    id: 8,
    name: "Smart Touch LED Desk Lamp",
    brand: "LumiHome",
    category: "Home",
    price: 899,
    mrp: 1699,
    rating: 4.5,
    reviewsCount: 94,
    image: "💡",
    bg: "#fef9c3",
    badge: "Study Essential",
    stock: 40,
    variants: [
      { name: "Warm White", bg: "#fef9c3" },
      { name: "Cool Daylight", bg: "#e0f2fe" }
    ],
    description: "Eye-care rechargeable study lamp with 3 brightness levels, flexible neck, and pen holder.",
    specs: [
      "3 Color Modes & Touch Dimming",
      "Eye-Protection Flicker-Free LED",
      "Built-in 2000mAh Rechargeable Battery",
      "360° Flexible Gooseneck Design"
    ],
    defaultReviews: [
      { user: "Ritam S.", rating: 4, comment: "রাতে পড়াশোনার জন্য দারুণ কাজের।", date: "25 Dec 2026" }
    ]
  }
];

const COUPONS = {
  SHOP10: { type: "percent", value: 10, max: 2000, minOrder: 500, label: "10% Off (up to ₹2,000)" },
  FIRST200: { type: "flat", value: 200, minOrder: 999, label: "Flat ₹200 Off (Min ₹999)" }
};

function safeRead(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch (e) {
    return fallback;
  }
}

function getCart() { return safeRead("sz_cart", []); }
function saveCart(cart) { localStorage.setItem("sz_cart", JSON.stringify(cart)); updateNavBadges(); }

function getWishlist() { return safeRead("sz_wishlist", []); }
function saveWishlist(list) { localStorage.setItem("sz_wishlist", JSON.stringify(list)); updateNavBadges(); }

function getOrders() { return safeRead("sz_orders", []); }
function saveOrders(orders) { localStorage.setItem("sz_orders", JSON.stringify(orders)); }

function getUser() { return safeRead("sz_user", null); }
function saveUser(user) { localStorage.setItem("sz_user", JSON.stringify(user)); }
function logoutUser() { localStorage.removeItem("sz_user"); }

function getAppliedCoupon() { return localStorage.getItem("sz_coupon") || ""; }
function saveAppliedCoupon(code) {
  if (code) localStorage.setItem("sz_coupon", code);
  else localStorage.removeItem("sz_coupon");
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id)) || PRODUCTS[0];
}

function formatINR(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN");
}

function calcDiscount(price, mrp) {
  return Math.round(((mrp - price) / mrp) * 100);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(productId, qty = 1, variantName = null, notify = true) {
  const product = getProductById(productId);
  const chosenVariant = variantName || product.variants[0].name;
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id && item.variant === chosenVariant);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, variant: chosenVariant, qty: qty });
  }
  saveCart(cart);
  if (notify) showToast("🛒 Added to Cart: " + product.name);
}

function toggleWishlist(productId) {
  let list = getWishlist();
  const id = Number(productId);
  if (list.includes(id)) {
    list = list.filter(x => x !== id);
    saveWishlist(list);
    showToast("💔 Removed from Wishlist");
    return false;
  } else {
    list.push(id);
    saveWishlist(list);
    showToast("❤️ Saved to Wishlist");
    return true;
  }
}

function getProductReviews(productId) {
  const product = getProductById(productId);
  const custom = safeRead("sz_reviews_" + product.id, []);
  return [...custom, ...product.defaultReviews];
}

function addProductReview(productId, user, rating, comment) {
  const key = "sz_reviews_" + Number(productId);
  const custom = safeRead(key, []);
  const dateStr = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  custom.unshift({ user: user.trim(), rating: Number(rating), comment: comment.trim(), date: dateStr });
  localStorage.setItem(key, JSON.stringify(custom));
}

function calculateCartTotals() {
  const cart = getCart();
  let subtotal = 0;
  let mrpTotal = 0;
  let itemCount = 0;

  cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    subtotal += p.price * item.qty;
    mrpTotal += p.mrp * item.qty;
    itemCount += item.qty;
  });

  const productDiscount = mrpTotal - subtotal;
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 49;

  let couponCode = getAppliedCoupon();
  let couponDiscount = 0;
  if (couponCode && COUPONS[couponCode]) {
    const c = COUPONS[couponCode];
    if (subtotal >= c.minOrder) {
      couponDiscount = c.type === "percent"
        ? Math.min(Math.round((subtotal * c.value) / 100), c.max)
        : c.value;
    } else {
      couponCode = "";
      saveAppliedCoupon("");
    }
  }

  const grandTotal = Math.max(0, subtotal + delivery - couponDiscount);
  return { subtotal, mrpTotal, productDiscount, delivery, couponCode, couponDiscount, grandTotal, itemCount };
}

function updateNavBadges() {
  const cartCount = getCart().reduce((sum, i) => sum + i.qty, 0);
  const wishCount = getWishlist().length;

  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = cartCount;
    el.style.display = cartCount > 0 ? "inline-block" : "none";
  });

  document.querySelectorAll(".wish-badge").forEach(el => {
    el.textContent = wishCount;
    el.style.display = wishCount > 0 ? "inline-block" : "none";
  });
}

document.addEventListener("DOMContentLoaded", updateNavBadges);
