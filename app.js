(function () {
  "use strict";

  // Device filter
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll("#device-grid .card");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.classList.toggle("is-active", c === chip); });
      cards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-cat") === filter;
        if (show) { card.removeAttribute("hidden"); } else { card.setAttribute("hidden", ""); }
      });
    });
  });

  // Reveal on scroll — added here so the page stays fully visible without JS.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".section-head, .section-note, .card, .split > *, .steps > li, .contact > *");
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Number(el.getAttribute("data-delay") || 0);
        window.setTimeout(function () { el.classList.add("is-in"); }, delay);
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    targets.forEach(function (el, i) {
      // small stagger inside a grid row
      el.setAttribute("data-delay", String((i % 3) * 60));
      io.observe(el);
    });
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) { y.textContent = String(new Date().getFullYear()); }
})();
