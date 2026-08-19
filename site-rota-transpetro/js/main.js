(function () {
  "use strict";

  /* Navbar shadow on scroll */
  var navbar = document.getElementById("navbar");
  var mobileCta = document.getElementById("mobile-cta");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle("scrolled", y > 10);
    }
    if (mobileCta) {
      var offer = document.getElementById("oferta");
      if (offer) {
        var offerRect = offer.getBoundingClientRect();
        var overOffer = offerRect.top <= window.innerHeight && offerRect.bottom >= 0;
        mobileCta.style.display = overOffer ? "none" : "block";
      }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Showcase — switching between mockup sheets */
  var main = document.getElementById("showcase-main");
  var thumbs = document.getElementById("showcase-thumbs");
  if (main && thumbs) {
    var pages = main.querySelectorAll(".mockup-page");

    function showSheet(sheet) {
      pages.forEach(function (page) {
        page.hidden = page.getAttribute("data-sheet") !== sheet;
      });
      thumbs.querySelectorAll(".thumb").forEach(function (t) {
        t.classList.toggle("active", t.getAttribute("data-sheet") === sheet);
      });
    }

    thumbs.addEventListener("click", function (e) {
      var btn = e.target.closest(".thumb");
      if (!btn) return;
      showSheet(btn.getAttribute("data-sheet"));
    });

    /* Auto-rotate the showcase */
    var sheets = Array.prototype.slice.call(pages).map(function (p) {
      return p.getAttribute("data-sheet");
    });
    var idx = 0;
    setInterval(function () {
      if (document.hidden) return;
      idx = (idx + 1) % sheets.length;
      showSheet(sheets[idx]);
    }, 4200);
  }

  /* Reveal-on-scroll */
  var revealTargets = document.querySelectorAll("h1, h2, .lead, .promo-card, .rota-grid, .diferencial-grid, .recebe-grid, .pq-grid, .plano-dias, .cred-grid, .conc-alert, .faq-list, .cta-final > .container, .problema-banner, .showcase, .impacto .container");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal", "visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Smooth anchor scroll offset handled by scroll-padding in CSS */
})();
