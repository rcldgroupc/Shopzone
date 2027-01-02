// ShopZone Pro - discovery.js (Updated: Instant 3-Image Gallery + Zoom)

(function () {
  function dgEsc(str) {
    if (typeof escapeHtml === "function") return escapeHtml(str);
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveProduct() {
    if (typeof product !== "undefined" && product) return product;
    if (typeof getProductById === "function") {
      var id = new URLSearchParams(window.location.search).get("id") || 1;
      return getProductById(id);
    }
    return null;
  }

  function getGalleryImages(p) {
    var imgs = [];

    function pushUnique(url) {
      if (url && typeof url === "string" && imgs.indexOf(url) === -1) {
        imgs.push(url);
      }
    }

    // ১. মূল প্রোডাক্টের ছবি
    var tmp = document.createElement("div");
    tmp.innerHTML = p.image || "";
    var mainEl = tmp.querySelector("img");
    if (mainEl && mainEl.getAttribute("src")) {
      pushUnique(mainEl.getAttribute("src"));
    }

    // ২. সব রিভিউ থেকে ছবি সংগ্রহ (getProductReviews + defaultReviews)
    if (typeof getProductReviews === "function") {
      var allRevs = getProductReviews(p.id) || [];
      for (var a = 0; a < allRevs.length; a++) {
        if (allRevs[a].images && allRevs[a].images.length) {
          for (var b = 0; b < allRevs[a].images.length; b++) {
            pushUnique(allRevs[a].images[b]);
          }
        }
      }
    }
    if (p.defaultReviews && p.defaultReviews.length) {
      for (var r = 0; r < p.defaultReviews.length; r++) {
        if (p.defaultReviews[r].images && p.defaultReviews[r].images.length) {
          for (var c = 0; c < p.defaultReviews[r].images.length; c++) {
            pushUnique(p.defaultReviews[r].images[c]);
          }
        }
      }
    }

    // ৩. ৩টি পূর্ণ না হলে CATALOG_SECTIONS থেকে একই ক্যাটাগরির ছবি নেওয়া
    if (imgs.length < 3 && typeof CATALOG_SECTIONS !== "undefined") {
      var targetCat = String(p.category || "").trim().toLowerCase();
      for (var i = 0; i < CATALOG_SECTIONS.length; i++) {
        var secCat = String(CATALOG_SECTIONS[i].category || "").trim().toLowerCase();
        if (secCat === targetCat) {
          var secImgs = CATALOG_SECTIONS[i].images || [];
          for (var j = 0; j < secImgs.length; j++) {
            pushUnique(secImgs[j]);
          }
          break;
        }
      }
    }

    return imgs.slice(0, 3);
  }

  function openFullscreen(url) {
    if (typeof openReviewImage === "function") {
      openReviewImage(url);
      return;
    }
    var lb = document.getElementById("imgLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "imgLightbox";
      lb.innerHTML = '<span class="lb-close">✕</span><img id="lbImg" src="" alt="Zoom Preview">';
      lb.onclick = function () { lb.classList.remove("show"); };
      document.body.appendChild(lb);
    }
    var lbImg = document.getElementById("lbImg");
    if (lbImg) {
      lbImg.src = url;
      lb.classList.add("show");
    }
  }

  function initProductGalleryZoom() {
    var activeProduct = getActiveProduct();
    if (!activeProduct) return;

    var visualBox = document.getElementById("visualBox");
    if (!visualBox || visualBox.querySelector(".sz-gallery-wrap")) return;

    var images = getGalleryImages(activeProduct);
    if (!images.length) return;

    var currentIdx = 0;
    var isZoomed = false;
    var canHover = false;
    try {
      canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    } catch (e) {
      canHover = false;
    }

    // পুরোনো সিঙ্গেল ইমেজ র‍্যাপারটি (badge ও variantLabel বাদে) সরিয়ে নেওয়া
    var children = Array.prototype.slice.call(visualBox.children);
    for (var i = 0; i < children.length; i++) {
      var child = children[i];
      if (
        !child.classList.contains("discount-tag") &&
        child.id !== "variantLabel" &&
        !child.classList.contains("sz-gallery-wrap")
      ) {
        child.remove();
      }
    }

    var wrap = document.createElement("div");
    wrap.className = "sz-gallery-wrap";

    var thumbsHtml = "";
    for (var t = 0; t < images.length; t++) {
      thumbsHtml +=
        '<button type="button" class="sz-thumb-btn' + (t === 0 ? " active" : "") + '" data-idx="' + t + '" aria-label="View image ' + (t + 1) + '">' +
          '<img src="' + dgEsc(images[t]) + '" alt="Thumbnail ' + (t + 1) + '">' +
        '</button>';
    }

    wrap.innerHTML =
      '<div class="sz-gallery-stage" id="szGalleryStage">' +
        '<img src="' + dgEsc(images[0]) + '" alt="' + dgEsc(activeProduct.name) + '" class="sz-main-img" id="szMainImg">' +
        '<button type="button" class="sz-gal-arrow prev" aria-label="Previous image">‹</button>' +
        '<button type="button" class="sz-gal-arrow next" aria-label="Next image">›</button>' +
        '<button type="button" class="sz-zoom-fs-btn" title="Full Screen Zoom">🔍</button>' +
        '<span class="sz-gal-counter" id="szGalCounter">1 / ' + images.length + '</span>' +
        '<span class="sz-zoom-hint" id="szZoomHint">' + (canHover ? "Hover / Click to Zoom" : "Tap to Zoom") + '</span>' +
      '</div>' +
      '<div class="sz-thumb-row">' + thumbsHtml + '</div>';

    var variantLabel = document.getElementById("variantLabel");
    if (variantLabel) {
      visualBox.insertBefore(wrap, variantLabel);
    } else {
      visualBox.appendChild(wrap);
    }

    var stage = document.getElementById("szGalleryStage");
    var mainImg = document.getElementById("szMainImg");
    var counter = document.getElementById("szGalCounter");
    var hint = document.getElementById("szZoomHint");
    var thumbBtns = wrap.querySelectorAll(".sz-thumb-btn");

    function resetZoom() {
      isZoomed = false;
      stage.classList.remove("is-zoomed");
      mainImg.style.transformOrigin = "50% 50%";
      hint.textContent = canHover ? "Hover / Click to Zoom" : "Tap to Zoom";
    }

    function setActiveImage(newIdx) {
      currentIdx = (newIdx + images.length) % images.length;
      mainImg.src = images[currentIdx];
      counter.textContent = (currentIdx + 1) + " / " + images.length;
      for (var k = 0; k < thumbBtns.length; k++) {
        thumbBtns[k].classList.toggle("active", k === currentIdx);
      }
      resetZoom();
    }

    function updateOrigin(clientX, clientY) {
      var rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var xPct = ((clientX - rect.left) / rect.width) * 100;
      var yPct = ((clientY - rect.top) / rect.height) * 100;
      xPct = Math.max(0, Math.min(100, xPct));
      yPct = Math.max(0, Math.min(100, yPct));
      mainImg.style.transformOrigin = xPct + "% " + yPct + "%";
    }

    for (var b = 0; b < thumbBtns.length; b++) {
      thumbBtns[b].addEventListener("click", function (e) {
        e.stopPropagation();
        setActiveImage(Number(this.getAttribute("data-idx")));
      });
    }

    wrap.querySelector(".sz-gal-arrow.prev").addEventListener("click", function (e) {
      e.stopPropagation();
      setActiveImage(currentIdx - 1);
    });
    wrap.querySelector(".sz-gal-arrow.next").addEventListener("click", function (e) {
      e.stopPropagation();
      setActiveImage(currentIdx + 1);
    });

    wrap.querySelector(".sz-zoom-fs-btn").addEventListener("click", function (e) {
      e.stopPropagation();
      openFullscreen(images[currentIdx]);
    });

    stage.addEventListener("click", function (e) {
      if (isZoomed) {
        resetZoom();
      } else {
        isZoomed = true;
        stage.classList.add("is-zoomed");
        updateOrigin(e.clientX, e.clientY);
        hint.textContent = canHover ? "Click to Reset" : "Drag to Pan • Tap to Reset";
      }
    });

    if (canHover) {
      stage.addEventListener("mousemove", function (e) {
        updateOrigin(e.clientX, e.clientY);
      });
      stage.addEventListener("mouseenter", function () {
        stage.classList.add("is-hovered");
      });
      stage.addEventListener("mouseleave", function () {
        stage.classList.remove("is-hovered");
        if (!isZoomed) mainImg.style.transformOrigin = "50% 50%";
      });
    }

    stage.addEventListener("touchmove", function (e) {
      if (!isZoomed || !e.touches || !e.touches.length) return;
      e.preventDefault();
      updateOrigin(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
  }

  function safeInit() {
    try {
      initProductGalleryZoom();
    } catch (err) {
      console.warn("Gallery error:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", safeInit);
  window.addEventListener("load", safeInit);
})();
