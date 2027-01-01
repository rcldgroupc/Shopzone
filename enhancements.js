// ShopZone Pro - Professional Enhancements (Dark Mode, Lightbox Zoom, Dynamic Categories)

document.addEventListener("DOMContentLoaded", () => {
  // ১. হোম পেজে ৯টি ক্যাটাগরি পিল অটোমেটিক বসানো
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

  // ২. হেডারে ডার্ক মোড টগল বাটন যোগ করা
  const headerActions = document.querySelector(".header-actions");
  if (headerActions) {
    const darkBtn = document.createElement("button");
    darkBtn.className = "icon-btn";
    darkBtn.id = "darkToggleBtn";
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

  // ৩. Back to Top বাটন
  const topBtn = document.createElement("button");
  topBtn.id = "backToTop";
  topBtn.textContent = "↑";
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 350);
  });

  // ৪. রিভিউ ছবির ফুল-স্ক্রিন জুম (Lightbox)
  const lightbox = document.createElement("div");
  lightbox.id = "imgLightbox";
  lightbox.innerHTML = `<span class="lb-close">✕</span><img id="lbImg" src="" alt="Preview">`;
  lightbox.onclick = () => lightbox.classList.remove("show");
  document.body.appendChild(lightbox);
});

function openReviewImage(url) {
  const lb = document.getElementById("imgLightbox");
  const img = document.getElementById("lbImg");
  if (lb && img) {
    img.src = url;
    lb.classList.add("show");
  }
}
