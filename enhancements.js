// ShopZone Pro - Complete Safe Enhancements (All 16 Features Included)

let compareList = [];
try {
  compareList = JSON.parse(localStorage.getItem("sz_compare") || "[]");
} catch (e) {
  compareList = [];
}

function safeRun(fn) {
  try {
    fn();
  } catch (err) {
    console.warn("Feature skipped:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  safeRun(initDynamicCategories);
  safeRun(initDarkMode);
  safeRun(initBackToTop);
  safeRun(initLightbox);
  safeRun(initAutocompleteAndVoice);
  safeRun(initFlashSaleTimer);
  safeRun(initPriceFilter);
  safeRun(initRecentlyViewed);
  safeRun(initQuickViewAndCompare);
  safeRun(initShareButton);
  safeRun(initOrderTracker);
  safeRun(initSupportChat);
  safeRun(initLuckyCouponBar);
  safeRun(initHeroCarousel);
  safeRun(initAddressBookAccount);
  safeRun(initAddressBookCheckout);
  safeRun(initPWA);
});

/* ১. ডাইনামিক ৯টি ক্যাটাগরি পিল */
function initDynamicCategories() {
  const catContainer = document.getElementById("categoryPills");
  if (catContainer && typeof CATALOG_SECTIONS !== "undefined") {
    const icons = {
      "Electronics": "📱", "Fashion": "👕", "Footwear": "👟",
      "Accessories": "⌚", "Home & Kitchen": "🏠", "Beauty": "💄",
      "Sports & Fitness": "🏋️", "Gaming": "🎮", "Books & Study": "📚"
    };
    catContainer.innerHTML =
      `<button class="cat-pill active" onclick="setCategory('All', this)">All (${PRODUCTS.length})</button>` +
      CATALOG_SECTIONS.map(s =>
        `<button class="cat-pill" onclick="setCategory('${s.category}', this)">${icons[s.category] || "🛍️"} ${s.category}</button>`
      ).join("");
  }
}

/* ২. ডার্ক মোড টগল */
function initDarkMode() {
  const headerActions = document.querySelector(".header-actions");
  if (!headerActions) return;
  const darkBtn = document.createElement("button");
  darkBtn.className = "icon-btn";
  darkBtn.title = "Toggle Dark Mode";
  const isDark = localStorage.getItem("sz_dark") === "1";
  if (isDark) document.body.classList.add("dark-mode");
  darkBtn.textContent = isDark ? "☀️" : "🌙";
  darkBtn.onclick = () => {
    const active = document.body.classList.toggle("dark-mode");
    localStorage.setItem("sz_dark", active ? "1" : "0");
    darkBtn.textContent = active ? "☀️" : "🌙";
  };
  headerActions.prepend(darkBtn);
}

/* ৩. Back to Top বাটন */
function initBackToTop() {
  const topBtn = document.createElement("button");
  topBtn.id = "backToTop";
  topBtn.textContent = "↑";
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(topBtn);
  window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 350));
}

/* ৪. রিভিউ ছবির জুম (Lightbox) */
function initLightbox() {
  const lb = document.createElement("div");
  lb.id = "imgLightbox";
  lb.innerHTML = `<span class="lb-close">✕</span><img id="lbImg" src="" alt="Preview">`;
  lb.onclick = () => lb.classList.remove("show");
  document.body.appendChild(lb);
}
function openReviewImage(url) {
  const lb = document.getElementById("imgLightbox");
  const img = document.getElementById("lbImg");
  if (lb && img) { img.src = url; lb.classList.add("show"); }
}

/* ৫. Search Autocomplete Menu + Voice Search (🎤) */
function initAutocompleteAndVoice() {
  const input = document.getElementById("searchInput");
  if (!input || typeof PRODUCTS === "undefined") return;

  const box = input.closest(".search-box");
  if (!box) return;
  box.style.position = "relative";
  box.style.overflow = "visible";

  // Voice Search বাটন
  const voiceBtn = document.createElement("button");
  voiceBtn.type = "button";
  voiceBtn.className = "voice-btn";
  voiceBtn.textContent = "🎤";
  voiceBtn.title = "Voice Search";
  box.insertBefore(voiceBtn, box.querySelector("button"));

  voiceBtn.onclick = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return showToast("🎤 Voice search not supported on this browser");
    const rec = new SpeechRec();
    rec.lang = "en-IN";
    voiceBtn.textContent = "🔴";
    rec.onresult = (e) => {
      input.value = e.results[0][0].transcript;
      input.dispatchEvent(new Event("input"));
      voiceBtn.textContent = "🎤";
    };
    rec.onerror = () => { voiceBtn.textContent = "🎤"; };
    rec.onend = () => { voiceBtn.textContent = "🎤"; };
    rec.start();
  };

  // Autocomplete Dropdown
  const menu = document.createElement("div");
  menu.className = "autocomplete-menu";
  box.appendChild(menu);

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { menu.style.display = "none"; return; }

    const matchedCats = [...new Set(PRODUCTS.map(p => p.category))]
      .filter(c => c.toLowerCase().includes(q)).slice(0, 2);
    const matchedProds = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    ).slice(0, 5);

    let html = "";
    matchedCats.forEach(c => {
      html += `<a href="search.html?q=${encodeURIComponent(c)}" class="ac-item ac-cat">📂 Category: <b>${c}</b> →</a>`;
    });
    matchedProds.forEach(p => {
      html += `
        <a href="product.html?id=${p.id}" class="ac-item">
          <span class="ac-thumb">${p.image}</span>
          <span class="ac-info"><b>${p.name}</b><small>${p.brand} • ${formatINR(p.price)}</small></span>
        </a>`;
    });
    html += `<a href="search.html?q=${encodeURIComponent(input.value.trim())}" class="ac-item ac-all">🔍 View all results for "<b>${escapeHtml(input.value.trim())}</b>" →</a>`;

    menu.innerHTML = html;
    menu.style.display = "block";
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value.trim()) {
      window.location.href = `search.html?q=${encodeURIComponent(input.value.trim())}`;
    }
  });

  document.addEventListener("click", (e) => {
    if (!box.contains(e.target)) menu.style.display = "none";
  });
}

/* ৬. Flash Sale Live Countdown Timer */
function initFlashSaleTimer() {
  const promo = document.querySelector(".promo-strip");
  if (!promo) return;
  const timerBox = document.createElement("div");
  timerBox.className = "flash-timer";
  promo.after(timerBox);

  let secs = 4 * 3600 + 28 * 60 + 45;
  const tick = () => {
    const h = String(Math.floor(secs / 3600)).padStart(2, "0");
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    timerBox.innerHTML = `<span>🔥 <b>FLASH SALE LIVE!</b> Extra discounts on 108+ items</span><span class="timer-pill">⏳ Ends in ${h}h : ${m}m : ${s}s</span>`;
    if (secs > 0) secs--;
  };
  tick();
  setInterval(tick, 1000);
}

/* ৭. Price Range Filter Slider (Home Page) */
function initPriceFilter() {
  const filterBar = document.querySelector(".filter-bar");
  if (!filterBar || typeof renderHomeProducts !== "function") return;

  const wrap = document.createElement("div");
  wrap.className = "price-filter-wrap";
  wrap.innerHTML = `
    <label for="maxPriceRange">💰 Max Price: <b id="maxPriceVal">₹50,000</b></label>
    <input type="range" id="maxPriceRange" min="500" max="50000" step="500" value="50000">
  `;
  filterBar.after(wrap);

  const slider = document.getElementById("maxPriceRange");
  slider.addEventListener("input", () => {
    const maxP = Number(slider.value);
    document.getElementById("maxPriceVal").textContent = formatINR(maxP);
    document.querySelectorAll("#productGrid .product-card").forEach(card => {
      const priceEl = card.querySelector(".price-now");
      const priceText = priceEl ? priceEl.textContent.replace(/[^\d]/g, "") : "0";
      card.style.display = Number(priceText) <= maxP ? "flex" : "none";
    });
  });
}

/* ৮. Recently Viewed Products */
function initRecentlyViewed() {
  const key = "sz_recent";
  let recent = [];
  try {
    recent = JSON.parse(localStorage.getItem(key) || "[]");
  } catch (e) {
    recent = [];
  }

  if (window.location.pathname.includes("product.html")) {
    const pid = Number(new URLSearchParams(window.location.search).get("id") || 1);
    recent = [pid, ...recent.filter(id => id !== pid)].slice(0, 6);
    localStorage.setItem(key, JSON.stringify(recent));
  }

  const catalogSec = document.getElementById("catalog");
  if (catalogSec && recent.length > 0 && typeof PRODUCTS !== "undefined") {
    const sec = document.createElement("section");
    sec.style.marginTop = "28px";
    sec.innerHTML = `
      <div class="section-head"><h2>🕒 Recently Viewed</h2></div>
      <div class="recent-strip">
        ${recent.map(id => {
          const p = getProductById(id);
          return `<a href="product.html?id=${p.id}" class="recent-card">
            <div class="recent-img">${p.image}</div>
            <div class="recent-name">${p.name}</div>
            <b>${formatINR(p.price)}</b>
          </a>`;
        }).join("")}
      </div>`;
    catalogSec.after(sec);
  }
}

/* ৯. Quick View Popup (👁️) ও Product Compare (⚖️) */
function initQuickViewAndCompare() {
  const modal = document.createElement("div");
  modal.id = "proModal";
  modal.innerHTML = `<div class="pro-modal-box"><button class="pro-modal-close" onclick="closeProModal()">✕</button><div id="proModalBody"></div></div>`;
  modal.addEventListener("click", (e) => { if (e.target === modal) closeProModal(); });
  document.body.appendChild(modal);

  const cmpBar = document.createElement("button");
  cmpBar.id = "compareFloatBtn";
  cmpBar.onclick = openCompareModal;
  document.body.appendChild(cmpBar);
  updateCompareBtn();

  const attachBtns = () => {
    document.querySelectorAll(".product-card").forEach(card => {
      if (card.querySelector(".pro-card-tools")) return;
      const link = card.querySelector("a[href*='product.html?id=']");
      if (!link) return;
      const pid = Number(new URLSearchParams(link.getAttribute("href").split("?")[1]).get("id"));
      const tools = document.createElement("div");
      tools.className = "pro-card-tools";
      tools.innerHTML = `
        <button title="Quick View" onclick="openQuickView(${pid})">👁️</button>
        <button title="Compare" onclick="toggleCompare(${pid})">⚖️</button>
      `;
      card.appendChild(tools);
    });
  };

  attachBtns();
  const grid = document.getElementById("productGrid") || document.getElementById("searchResultsGrid");
  if (grid) new MutationObserver(attachBtns).observe(grid, { childList: true });
}

function closeProModal() { document.getElementById("proModal").classList.remove("show"); }

function openQuickView(id) {
  const p = getProductById(id);
  document.getElementById("proModalBody").innerHTML = `
    <div style="text-align:center;margin-bottom:12px;"><div style="height:180px;display:flex;justify-content:center;">${p.image}</div></div>
    <span class="brand-label">${p.brand} • ${p.category}</span>
    <h3 style="margin:4px 0 8px;">${p.name}</h3>
    <div class="price-row"><span class="price-now">${formatINR(p.price)}</span><span class="price-mrp">${formatINR(p.mrp)}</span></div>
    <p class="muted" style="margin-bottom:14px;">${p.description}</p>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-primary" style="flex:1;" onclick="addToCart(${p.id}); closeProModal();">🛒 Add to Cart</button>
      <a href="product.html?id=${p.id}" class="btn btn-outline">Full Details</a>
    </div>`;
  document.getElementById("proModal").classList.add("show");
}

function toggleCompare(id) {
  if (compareList.includes(id)) {
    compareList = compareList.filter(x => x !== id);
    showToast("Removed from Compare");
  } else {
    if (compareList.length >= 3) return showToast("⚠️ Max 3 products can be compared");
    compareList.push(id);
    showToast("⚖️ Added to Compare");
  }
  localStorage.setItem("sz_compare", JSON.stringify(compareList));
  updateCompareBtn();
}

function updateCompareBtn() {
  const btn = document.getElementById("compareFloatBtn");
  if (!btn) return;
  btn.style.display = compareList.length > 0 ? "flex" : "none";
  btn.textContent = `⚖️ Compare (${compareList.length})`;
}

function openCompareModal() {
  const items = compareList.map(id => getProductById(id));
  document.getElementById("proModalBody").innerHTML = `
    <h3 style="margin-bottom:12px;color:var(--primary);">⚖️ Product Comparison</h3>
    <div style="overflow-x:auto;">
      <table class="compare-table">
        <tr><th>Feature</th>${items.map(p => `<th>${p.name}</th>`).join("")}</tr>
        <tr><td><b>Price</b></td>${items.map(p => `<td><b>${formatINR(p.price)}</b></td>`).join("")}</tr>
        <tr><td><b>Brand</b></td>${items.map(p => `<td>${p.brand}</td>`).join("")}</tr>
        <tr><td><b>Rating</b></td>${items.map(p => `<td>${p.rating} ★</td>`).join("")}</tr>
        <tr><td><b>Category</b></td>${items.map(p => `<td>${p.category}</td>`).join("")}</tr>
        <tr><td><b>Action</b></td>${items.map(p => `<td><button class="btn btn-primary" style="padding:5px 8px;font-size:11px;" onclick="addToCart(${p.id})">Add</button></td>`).join("")}</tr>
      </table>
    </div>
    <button class="btn btn-danger" style="margin-top:12px;width:100%;" onclick="compareList=[];localStorage.setItem('sz_compare','[]');updateCompareBtn();closeProModal();">Clear Compare</button>`;
  document.getElementById("proModal").classList.add("show");
}

/* ১০. Share Product Button (product.html) */
function initShareButton() {
  const wishBtn = document.getElementById("detailWishBtn");
  if (!wishBtn) return;
  const shareBtn = document.createElement("button");
  shareBtn.className = "btn btn-outline";
  shareBtn.textContent = "📤 Share";
  shareBtn.onclick = async () => {
    const shareData = { title: document.title, url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (e) {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      showToast("🔗 Product link copied!");
    }
  };
  wishBtn.after(shareBtn);
}

/* ১১. Live Order Tracking Progress Bar (account.html) */
function initOrderTracker() {
  document.querySelectorAll(".order-card").forEach(card => {
    const isCancelled = card.querySelector(".status-cancelled");
    if (isCancelled) return;
    const tracker = document.createElement("div");
    tracker.className = "order-tracker";
    tracker.innerHTML = `
      <span class="step done">✓ Confirmed</span>
      <span class="step done">✓ Packed</span>
      <span class="step active">🚚 Shipped</span>
      <span class="step">📦 Delivered</span>`;
    card.appendChild(tracker);
  });
}

/* ১২. Floating Support Chatbot (💬) */
function initSupportChat() {
  const btn = document.createElement("button");
  btn.id = "chatFloatBtn";
  btn.textContent = "💬";
  btn.title = "Help & Support";

  const box = document.createElement("div");
  box.id = "chatBox";
  box.innerHTML = `
    <div class="chat-head"><span>🤖 ShopZone Support</span><button onclick="document.getElementById('chatBox').classList.remove('open')">✕</button></div>
    <div class="chat-body" id="chatBody"><div class="bot-msg">হ্যালো! আমি ShopZone অ্যাসিস্ট্যান্ট। নিচের যেকোনো বিষয়ে ক্লিক করুন:</div></div>
    <div class="chat-quick">
      <button onclick="askBot('coupon')">🎟️ Coupons</button>
      <button onclick="askBot('delivery')">🚚 Delivery</button>
      <button onclick="askBot('return')">🔄 Return</button>
    </div>`;

  btn.onclick = () => box.classList.toggle("open");
  document.body.append(btn, box);
}

function askBot(type) {
  const body = document.getElementById("chatBody");
  const replies = {
    coupon: "🎟️ <b>SHOP10</b> দিয়ে ১০% ছাড় এবং <b>FIRST200</b> দিয়ে ₹২০০ ছাড় পাবেন!",
    delivery: "🚚 ₹৯৯৯-এর বেশি অর্ডারে সম্পূর্ণ ফ্রি ডেলিভারি (৩-৪ দিনের মধ্যে)।",
    return: "🔄 যেকোনো প্রোডাক্টে ৭ দিনের সহজ রিপ্লেসমেন্ট পলিসি রয়েছে।"
  };
  body.innerHTML += `<div class="bot-msg">${replies[type]}</div>`;
  body.scrollTop = body.scrollHeight;
}

/* ১৩. Daily Lucky Coupon Copy Bar */
function initLuckyCouponBar() {
  const promo = document.querySelector(".promo-strip");
  if (!promo) return;
  promo.style.cursor = "pointer";
  promo.title = "Click to copy SHOP10";
  promo.onclick = () => {
    if (navigator.clipboard) navigator.clipboard.writeText("SHOP10");
    showToast("🎁 Coupon 'SHOP10' copied! Use it in Cart.");
  };
}

/* ১৪. Hero Banner Carousel with Real Background Images (index.html) */
function initHeroCarousel() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slides = [
    {
      tag: "⚡ GRAND FESTIVE SALE",
      title: "Smart Shopping,<br>Delivered Fast.",
      desc: "Up to 50% off on Electronics, Fashion & Daily Essentials.",
      btn: "Explore Deals →",
      link: "#catalog",
      emoji: "🛍️",
      bg: "linear-gradient(135deg, rgba(19, 59, 114, 0.82), rgba(37, 99, 235, 0.65)), url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80')"
    },
    {
      tag: "🎧 TECH & GAMING FEST",
      title: "Upgrade Your Gear,<br>Save Big Today.",
      desc: "Top Smartphones, Laptops & RGB Gaming Accessories.",
      btn: "Shop Electronics →",
      link: "search.html?q=Electronics",
      emoji: "🎮",
      bg: "linear-gradient(135deg, rgba(30, 27, 75, 0.85), rgba(109, 40, 217, 0.65)), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80')"
    },
    {
      tag: "👟 FASHION & FOOTWEAR",
      title: "Fresh Styles For<br>Every Season.",
      desc: "Use code SHOP10 for instant 10% OFF on your order.",
      btn: "Shop Fashion →",
      link: "search.html?q=Fashion",
      emoji: "👟",
      bg: "linear-gradient(135deg, rgba(6, 78, 59, 0.82), rgba(16, 185, 129, 0.60)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80')"
    }
  ];

  let idx = 0;
  hero.classList.add("hero-carousel");

  const renderSlide = () => {
    const s = slides[idx];
    hero.style.backgroundImage = s.bg;
    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "center";
    hero.style.backgroundRepeat = "no-repeat";

    hero.innerHTML = `
      <div class="hero-slide-content">
        <span class="hero-tag">${s.tag}</span>
        <h1>${s.title}</h1>
        <p>${s.desc}</p>
        <a href="${s.link}" class="btn btn-accent">${s.btn}</a>
      </div>
      <div class="hero-emoji">${s.emoji}</div>
      <button class="carousel-btn prev" aria-label="Previous">‹</button>
      <button class="carousel-btn next" aria-label="Next">›</button>
      <div class="carousel-dots">
        ${slides.map((_, i) => `<span class="dot ${i === idx ? "active" : ""}" data-i="${i}"></span>`).join("")}
      </div>
    `;

    hero.querySelector(".prev").onclick = () => { idx = (idx - 1 + slides.length) % slides.length; renderSlide(); };
    hero.querySelector(".next").onclick = () => { idx = (idx + 1) % slides.length; renderSlide(); };
    hero.querySelectorAll(".dot").forEach(d => {
      d.onclick = () => { idx = Number(d.dataset.i); renderSlide(); };
    });
  };

  renderSlide();
  setInterval(() => {
    idx = (idx + 1) % slides.length;
    renderSlide();
  }, 4500);
}

/* ১৫. Saved Address Book Helper */
function getSavedAddresses() {
  try { return JSON.parse(localStorage.getItem("sz_addresses") || "[]"); }
  catch (e) { return []; }
}
function saveAddresses(list) {
  localStorage.setItem("sz_addresses", JSON.stringify(list));
}

/* ১৫(ক). Account Page-এ Saved Address Book */
function initAddressBookAccount() {
  const authSec = document.getElementById("authSection");
  if (!authSec) return;

  const panel = document.createElement("div");
  panel.className = "panel";
  panel.id = "addressBookPanel";
  authSec.after(panel);

  const renderBook = () => {
    const list = getSavedAddresses();
    panel.innerHTML = `
      <div class="section-head">
        <h2>📍 Saved Addresses (${list.length})</h2>
      </div>
      <div id="savedAddrList">
              ${list.length === 0
          ? `<p class="muted" style="margin-bottom:14px;">No saved addresses yet. Add one below for 1-click checkout.</p>`
          : list.map((a, i) => `
            <div class="addr-card">
              <div>
                <span class="addr-tag">${escapeHtml(a.label)}</span>
                <strong>${escapeHtml(a.name)}</strong> (${escapeHtml(a.phone)})
                <p class="muted" style="margin-top:4px;">${escapeHtml(a.street)}, ${escapeHtml(a.city)} - ${escapeHtml(a.pin)}</p>
              </div>
              <button class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="deleteSavedAddress(${i})">Delete</button>
            </div>
          `).join("")}
      </div>
      <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;">
      <h3 style="font-size:15px;margin-bottom:10px;">+ Add New Address</h3>
      <form id="addAddrForm">
        <div class="form-grid">
          <div class="form-group"><label>Label</label>
            <select id="abLabel"><option>Home</option><option>Office</option><option>Other</option></select>
          </div>
          <div class="form-group"><label>Full Name *</label><input type="text" id="abName" required placeholder="Full name"></div>
          <div class="form-group"><label>Phone *</label><input type="tel" id="abPhone" required pattern="[0-9]{10}" placeholder="10-digit phone"></div>
          <div class="form-group"><label>Pincode *</label><input type="text" id="abPin" required pattern="[0-9]{6}" placeholder="6-digit pincode"></div>
        </div>
        <div class="form-grid">
          <div class="form-group"><label>House / Street / Area *</label><input type="text" id="abStreet" required placeholder="Full street address"></div>
          <div class="form-group"><label>City *</label><input type="text" id="abCity" required placeholder="e.g. Kolkata"></div>
        </div>
        <button type="submit" class="btn btn-primary">Save Address</button>
      </form>
    `;

    document.getElementById("addAddrForm").onsubmit = (e) => {
      e.preventDefault();
      const updated = getSavedAddresses();
      updated.unshift({
        label: document.getElementById("abLabel").value,
        name: document.getElementById("abName").value.trim(),
        phone: document.getElementById("abPhone").value.trim(),
        street: document.getElementById("abStreet").value.trim(),
        city: document.getElementById("abCity").value.trim(),
        pin: document.getElementById("abPin").value.trim()
      });
      saveAddresses(updated);
      showToast("📍 Address saved!");
      renderBook();
    };
  };

  window.deleteSavedAddress = (i) => {
    const updated = getSavedAddresses();
    updated.splice(i, 1);
    saveAddresses(updated);
    showToast("Address deleted");
    renderBook();
  };

  renderBook();
}
/* ১৫(খ). Checkout Page-এ ১ ক্লিকে সেভ করা ঠিকানা সিলেক্ট করা */
function initAddressBookCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;
  const list = getSavedAddresses();
  if (list.length === 0) return;

  const firstPanel = form.querySelector(".panel");
  if (!firstPanel) return;

  const bar = document.createElement("div");
  bar.className = "addr-picker-box";
  bar.innerHTML = `
    <strong style="font-size:13px;display:block;margin-bottom:8px;">📍 Quick Fill from Saved Addresses:</strong>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${list.map((a, i) => `
        <button type="button" class="addr-pick-btn" data-idx="${i}">
          ${escapeHtml(a.label)}: ${escapeHtml(a.name)} (${escapeHtml(a.city)})
        </button>
      `).join("")}
    </div>
  `;
  firstPanel.prepend(bar);

  bar.querySelectorAll(".addr-pick-btn").forEach(btn => {
    btn.onclick = () => {
      const a = list[Number(btn.dataset.idx)];
      document.getElementById("addrName").value = a.name;
      document.getElementById("addrPhone").value = a.phone;
      document.getElementById("addrStreet").value = a.street;
      document.getElementById("addrCity").value = a.city;
      document.getElementById("addrPin").value = a.pin;
      showToast("✅ Address filled automatically!");
    };
  });
}
/* ১৬. PWA Service Worker & Install App Button */
function initPWA() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;

    const headerActions = document.querySelector(".header-actions");
    if (!headerActions || document.getElementById("pwaInstallBtn")) return;

    const btn = document.createElement("button");
    btn.id = "pwaInstallBtn";
    btn.className = "icon-btn";
    btn.style.background = "#f59e0b";
    btn.style.color = "#0f172a";
    btn.textContent = "📲 Install";
    btn.onclick = async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") btn.remove();
      deferredPrompt = null;
    };
    headerActions.prepend(btn);
  });
}