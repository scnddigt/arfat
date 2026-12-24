(function () {
  // 1. Ganti tema terang / gelap
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggle");

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeLabel() {
    var isDark = currentTheme() === "dark";
    themeBtn.textContent = isDark ? "Terang" : "Gelap";
  }

  try {
    var saved = localStorage.getItem("arfat-theme");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
  } catch (err) {}

  updateThemeLabel();

  themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("arfat-theme", next);
    } catch (err) {}
    updateThemeLabel();
  });

  // 2. Menu navigasi di layar HP
  var menuBtn = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Filter kategori koleksi
  var filterButtons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        if (target === "semua" || cat === target) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
})();
