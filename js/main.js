/* =========================================================
   埼玉川釣りガイド — interactions
   - スクロールでの静かなフェードイン
   - ヘッダーの背景切り替え
   - モバイルメニュー
   - FAQ アコーディオン
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. Reveal on scroll (Intersection Observer) ---------- */
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    // フォールバック：全表示
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 2. Header background on scroll ---------- */
  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (window.scrollY > 60) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 3. Mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var drawer = document.getElementById("navDrawer");

  var closeDrawer = function () {
    toggle.classList.remove("is-open");
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-label", "メニューを開く");
  };

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    });

    // ドロワー内リンクで閉じる
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeDrawer);
    });
  }

  /* ---------- 4. FAQ accordion ---------- */
  var faqButtons = document.querySelectorAll(".faq-q");
  faqButtons.forEach(function (btn) {
    var answer = btn.nextElementSibling;
    btn.addEventListener("click", function () {
      var isOpen = btn.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        btn.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = null;
      } else {
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // ウィンドウリサイズ時に開いているFAQの高さを再計算
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      document.querySelectorAll('.faq-q[aria-expanded="true"]').forEach(function (btn) {
        var answer = btn.nextElementSibling;
        answer.style.maxHeight = answer.scrollHeight + "px";
      });
    }, 150);
  });
})();
