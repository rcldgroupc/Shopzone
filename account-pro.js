// ShopZone Pro - account-pro.js (Profile Edit + Avatar Upload with Compression)

(function () {
  var AVATAR_KEY = "sz_user_avatar";
  var isUpdatingAuth = false;

  function apEsc(str) {
    if (typeof escapeHtml === "function") return escapeHtml(str);
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function apToast(msg) {
    if (typeof showToast === "function") showToast(msg);
    else alert(msg);
  }

  function getSavedAvatar() {
    try {
      return localStorage.getItem(AVATAR_KEY) || "";
    } catch (e) {
      return "";
    }
  }

  function saveAvatarData(dataUrl) {
    try {
      if (dataUrl) {
        localStorage.setItem(AVATAR_KEY, dataUrl);
      } else {
        localStorage.removeItem(AVATAR_KEY);
      }
      return true;
    } catch (e) {
      apToast("⚠️ স্টোরেজ পূর্ণ! আরও ছোট একটি ছবি বেছে নিন।");
      return false;
    }
  }

  // ছবিকে 220x220 স্কয়ার JPEG-তে কম্প্রেস করা (LocalStorage-এ নিরাপদভাবে রাখার জন্য)
  function compressAvatarFile(file, callback) {
    if (!file || !file.type || file.type.indexOf("image/") !== 0) {
      apToast("❌ অনুগ্রহ করে একটি সঠিক ছবির ফাইল বেছে নিন।");
      return;
    }
    var reader = new FileReader();
    reader.onerror = function () {
      apToast("❌ ছবি পড়তে সমস্যা হয়েছে।");
    };
    reader.onload = function (ev) {
      var img = new Image();
      img.onerror = function () {
        apToast("❌ ছবিটি লোড করা যায়নি।");
      };
      img.onload = function () {
        var SIZE = 220;
        var side = Math.min(img.width, img.height);
        var sx = (img.width - side) / 2;
        var sy = (img.height - side) / 2;

        var canvas = document.createElement("canvas");
        canvas.width = SIZE;
        canvas.height = SIZE;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, sx, sy, side, side, 0, 0, SIZE, SIZE);

        var compressed = canvas.toDataURL("image/jpeg", 0.78);
        callback(compressed);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function getAvatarInnerHtml(name, avatarUrl) {
    if (avatarUrl) {
      return '<img src="' + apEsc(avatarUrl) + '" alt="Profile Avatar">';
    }
    var initial = (name || "U").trim().charAt(0).toUpperCase();
    return '<span class="sz-avatar-initial">' + apEsc(initial) + '</span>';
  }

  // হেডারের Account বাটনে ছোট অ্যাভাটার দেখানো (যদি লগইন ও ছবি থাকে)
  function syncHeaderAvatar() {
    var accLink = document.querySelector('.header-actions a[href="account.html"]');
    if (!accLink) return;
    var oldImg = accLink.querySelector(".sz-hdr-avatar");
    if (oldImg) oldImg.remove();

    var user = typeof getUser === "function" ? getUser() : null;
    var avatar = getSavedAvatar();
    if (!user || !avatar) return;

    var img = document.createElement("img");
    img.src = avatar;
    img.alt = "User";
    img.className = "sz-hdr-avatar";
    accLink.prepend(img);
  }

  function renderEnhancedProfile(authSec, user) {
    var avatar = getSavedAvatar();

    authSec.innerHTML =
      '<div id="szProfileCard" class="sz-profile-card">' +
        '<div class="sz-profile-main">' +
          '<div class="sz-avatar-box">' +
            '<div class="sz-avatar-circle" id="szAvatarDisplay">' + getAvatarInnerHtml(user.name, avatar) + '</div>' +
            '<button type="button" class="sz-avatar-cam" id="szAvatarCamBtn" title="Change Profile Photo">📷</button>' +
            '<input type="file" id="szAvatarFileInput" accept="image/*" style="display:none;">' +
          '</div>' +
          '<div class="sz-profile-info">' +
            '<h2 style="color:var(--primary);margin-bottom:2px;">👋 Hello, ' + apEsc(user.name) + '</h2>' +
            '<p class="muted">' + apEsc(user.email) + ' | 📞 ' + apEsc(user.phone) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="sz-profile-actions">' +
          '<button type="button" class="btn btn-outline" id="szOpenEditBtn">✏️ Edit Profile</button>' +
          '<button type="button" class="btn btn-danger" id="szLogoutBtn">Logout</button>' +
        '</div>' +
      '</div>' +

      '<form id="szEditProfilePanel" class="sz-edit-panel" style="display:none;">' +
        '<div class="sz-edit-photo-bar">' +
          '<button type="button" class="btn btn-outline" id="szUploadPhotoBtn">🖼️ Upload Photo</button>' +
          '<button type="button" class="btn btn-danger" id="szRemovePhotoBtn" style="display:' + (avatar ? "inline-flex" : "none") + ';">Remove Photo</button>' +
        '</div>' +
        '<div class="form-grid">' +
          '<div class="form-group">' +
            '<label>Full Name *</label>' +
            '<input type="text" id="epName" required value="' + apEsc(user.name) + '" placeholder="Your Name">' +
          '</div>' +
          '<div class="form-group">' +
            '<label>Phone Number *</label>' +
            '<input type="tel" id="epPhone" required pattern="[0-9]{10}" maxlength="10" value="' + apEsc(user.phone) + '" placeholder="10-digit number">' +
          '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label>Email Address *</label>' +
          '<input type="email" id="epEmail" required value="' + apEsc(user.email) + '" placeholder="you@example.com">' +
        '</div>' +
        '<div class="sz-edit-actions">' +
          '<button type="submit" class="btn btn-primary">💾 Save Changes</button>' +
          '<button type="button" class="btn btn-outline" id="szCancelEditBtn">Cancel</button>' +
        '</div>' +
      '</form>';

    var fileInput = document.getElementById("szAvatarFileInput");
    var avatarDisplay = document.getElementById("szAvatarDisplay");
    var editPanel = document.getElementById("szEditProfilePanel");
    var removeBtn = document.getElementById("szRemovePhotoBtn");

    function triggerPicker() {
      fileInput.click();
    }

    document.getElementById("szAvatarCamBtn").onclick = triggerPicker;
    document.getElementById("szUploadPhotoBtn").onclick = triggerPicker;

    fileInput.onchange = function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      compressAvatarFile(file, function (dataUrl) {
        if (saveAvatarData(dataUrl)) {
          avatarDisplay.innerHTML = getAvatarInnerHtml(user.name, dataUrl);
          removeBtn.style.display = "inline-flex";
          syncHeaderAvatar();
          apToast("✅ প্রোফাইল ছবি আপডেট হয়েছে!");
        }
        fileInput.value = "";
      });
    };

    removeBtn.onclick = function () {
      saveAvatarData("");
      avatarDisplay.innerHTML = getAvatarInnerHtml(user.name, "");
      removeBtn.style.display = "none";
      syncHeaderAvatar();
      apToast("🗑️ প্রোফাইল ছবি সরানো হয়েছে");
    };

    document.getElementById("szOpenEditBtn").onclick = function () {
      editPanel.style.display = editPanel.style.display === "none" ? "block" : "none";
    };

    document.getElementById("szCancelEditBtn").onclick = function () {
      editPanel.style.display = "none";
    };

    document.getElementById("szLogoutBtn").onclick = function () {
      if (typeof doLogout === "function") {
        doLogout();
      } else if (typeof logoutUser === "function") {
        logoutUser();
        window.location.reload();
      }
      syncHeaderAvatar();
    };

    editPanel.onsubmit = function (e) {
      e.preventDefault();
      var newName = document.getElementById("epName").value.trim();
      var newPhone = document.getElementById("epPhone").value.trim();
      var newEmail = document.getElementById("epEmail").value.trim();

      if (newName.length < 2) {
        apToast("❌ সঠিক নাম লিখুন।");
        return;
      }
      if (!/^[0-9]{10}$/.test(newPhone)) {
        apToast("❌ ১০ সংখ্যার সঠিক ফোন নম্বর দিন।");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
        apToast("❌ সঠিক ইমেইল অ্যাড্রেস দিন।");
        return;
      }

      var updated = { name: newName, phone: newPhone, email: newEmail };
      if (typeof saveUser === "function") {
        saveUser(updated);
      }

      isUpdatingAuth = true;
      try {
        renderEnhancedProfile(authSec, updated);
      } finally {
        isUpdatingAuth = false;
      }
      syncHeaderAvatar();
      apToast("✅ প্রোফাইল সফলভাবে আপডেট হয়েছে!");
    };
  }

  function enhanceAuthSection() {
    if (isUpdatingAuth) return;
    var authSec = document.getElementById("authSection");
    if (!authSec) return;
    var user = typeof getUser === "function" ? getUser() : null;
    if (!user) return;
    if (authSec.querySelector("#szProfileCard")) return;

    isUpdatingAuth = true;
    try {
      renderEnhancedProfile(authSec, user);
    } finally {
      isUpdatingAuth = false;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    try {
      enhanceAuthSection();
      syncHeaderAvatar();

      // লগইন করার সাথে সাথেই অটোমেটিক নতুন অ্যাভাটার ও এডিট বাটন চালু করার জন্য
      var authSec = document.getElementById("authSection");
      if (authSec && typeof MutationObserver !== "undefined") {
        new MutationObserver(function () {
          enhanceAuthSection();
          syncHeaderAvatar();
        }).observe(authSec, { childList: true });
      }
    } catch (err) {
      console.warn("Account Pro error:", err);
    }
  });
})();
