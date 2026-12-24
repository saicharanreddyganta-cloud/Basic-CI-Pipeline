/* =====================================================
   SMARTCI — static presentation website interactions
   No backend, no APIs: purely frontend behaviour.
   ===================================================== */
(function () {
  "use strict";

  var sidebar = document.getElementById("sidebar");
  var menuToggle = document.getElementById("menuToggle");
  var backdrop = document.getElementById("backdrop");
  var toTop = document.getElementById("toTop");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  /* ---------- Mobile drawer ---------- */
  function closeMenu() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuToggle.addEventListener("click", function () {
    var isOpen = sidebar.classList.toggle("open");
    backdrop.classList.toggle("show", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  backdrop.addEventListener("click", closeMenu);

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* Close the drawer after picking a section (mobile) */
  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- Smooth scrolling with fixed-bar offset ---------- */
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      var target = id && id.length > 1 ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });

  /* ---------- Navigation highlighting (scroll spy) ---------- */
  var spyLock = false;

  function highlight() {
    var fromTop = window.scrollY + 120;
    var currentId = sections.length ? sections[0].id : null;

    sections.forEach(function (section) {
      if (section.offsetTop <= fromTop) currentId = section.id;
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", function () {
    if (spyLock) return;
    spyLock = true;
    window.requestAnimationFrame(function () {
      highlight();
      if (toTop) toTop.classList.toggle("show", window.scrollY > 400);
      spyLock = false;
    });
  }, { passive: true });

  highlight();

  /* ---------- Back to top ---------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Expandable tool cards ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-expandable]"), function (card) {
    var toggle = card.querySelector(".tool-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var isOpen = card.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ---------- About accordion ---------- */
  var accItems = Array.prototype.slice.call(document.querySelectorAll(".acc-item"));
  accItems.forEach(function (item) {
    var toggle = item.querySelector(".acc-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      accItems.forEach(function (other) {
        other.classList.remove("open");
        var t = other.querySelector(".acc-toggle");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
