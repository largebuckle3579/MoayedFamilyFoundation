(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var logo = document.querySelector(".logo");
  var mainEl = document.querySelector("main");
  var footerEl = document.querySelector("footer");
  var yearEl = document.getElementById("year");

  var mqMobile = window.matchMedia("(max-width: 900px)");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function isMobileNav() {
    return mqMobile.matches;
  }

  function getTrapFocusables() {
    if (!header || !nav || !toggle || !logo) return [];
    var links = Array.prototype.slice.call(nav.querySelectorAll("a[href]"));
    var list = [logo, toggle].concat(links);
    return list.filter(function (el) {
      return el && typeof el.focus === "function";
    });
  }

  function trapTabKey(e) {
    if (e.key !== "Tab") return;
    if (!header.classList.contains("is-open") || !isMobileNav()) return;

    var items = getTrapFocusables();
    if (!items.length) return;

    var i = items.indexOf(document.activeElement);
    if (e.shiftKey) {
      if (i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    } else if (i === items.length - 1) {
      e.preventDefault();
      items[0].focus();
    }
  }

  function setOpen(open) {
    if (!header || !toggle) return;
    var wasOpen = header.classList.contains("is-open");

    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";

    if (open && isMobileNav()) {
      if (mainEl) mainEl.setAttribute("inert", "");
      if (footerEl) footerEl.setAttribute("inert", "");
      document.addEventListener("keydown", trapTabKey);
      var firstLink = nav && nav.querySelector("a[href]");
      if (firstLink) firstLink.focus();
    } else {
      if (mainEl) mainEl.removeAttribute("inert");
      if (footerEl) footerEl.removeAttribute("inert");
      document.removeEventListener("keydown", trapTabKey);
      if (wasOpen && !open && toggle.offsetParent !== null) toggle.focus();
    }
  }

  mqMobile.addEventListener("change", function () {
    if (!mqMobile.matches && header && header.classList.contains("is-open")) {
      setOpen(false);
    }
  });

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("is-open"));
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }
})();
