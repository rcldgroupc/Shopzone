// ১. প্রতিটি প্রোডাক্টের আসল ছবির অনলাইন লিংক (ID অনুযায়ী)
const PRODUCT_IMAGES = {
  1: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80", // Smartphone
  2: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80", // Laptop
  3: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80", // Headphones
  4: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80", // Smart Watch
  5: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80", // T-Shirt
  6: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", // Running Shoes
  7: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80", // Backpack
  8: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"  // Desk Lamp
};

// ২. প্রতিটি পেজের ব্যাকগ্রাউন্ড ছবির লিংক
const PAGE_BACKGROUNDS = {
  "index.html": "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
  "product.html": "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=80",
  "cart.html": "https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1200&q=80",
  "checkout.html": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
  "wishlist.html": "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?auto=format&fit=crop&w=1200&q=80",
  "account.html": "https://images.unsplash.com/photo-1557683311-eac922347aa1?auto=format&fit=crop&w=1200&q=80"
};

// ৩. হোম পেজের হিরো ব্যানারের ব্যাকগ্রাউন্ড লিংক
const HERO_BG_IMAGE = "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=80";

// ৪. data.js-এর প্রোডাক্টগুলোতে অটোমেটিক আসল ছবি বসিয়ে দেওয়া
if (typeof PRODUCTS !== "undefined") {
  PRODUCTS.forEach(p => {
    if (PRODUCT_IMAGES[p.id]) {
      p.image = `<img src="${PRODUCT_IMAGES[p.id]}" alt="${p.name}" class="real-prod-img" loading="lazy">`;
    }
  });
}

// ৫. বর্তমান পেজ অনুযায়ী ব্যাকগ্রাউন্ড ও হিরো ব্যানার অ্যাপ্লাই করা
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  const pageName = path.substring(path.lastIndexOf("/") + 1) || "index.html";
  const bgUrl = PAGE_BACKGROUNDS[pageName] || PAGE_BACKGROUNDS["index.html"];

  // পুরো পেজের হালকা ওভারলেসহ ব্যাকগ্রাউন্ড
  document.body.style.backgroundImage =
    `linear-gradient(rgba(241, 245, 249, 0.90), rgba(241, 245, 249, 0.94)), url("${bgUrl}")`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundAttachment = "fixed";

  // হিরো ব্যানারের ব্যাকগ্রাউন্ড (শুধু হোম পেজে)
  const heroEl = document.querySelector(".hero");
  if (heroEl) {
    heroEl.style.backgroundImage =
      `linear-gradient(120deg, rgba(19, 59, 114, 0.82), rgba(37, 99, 235, 0.72)), url("${HERO_BG_IMAGE}")`;
    heroEl.style.backgroundSize = "cover";
    heroEl.style.backgroundPosition = "center";
  }
});
