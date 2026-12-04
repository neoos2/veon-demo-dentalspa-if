// Dental Spa demo page script (inline, no dependencies). Everything here is progressive:
// without scripting the page shows all content (open price groups, all three reviews, a visible call bar).
(function () {
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  // 1. Reveal: big numbers and the hero panorama ([data-reveal] → .is-visible)
  var items = doc.querySelectorAll("[data-reveal]");
  if (reduce || !hasIO) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    requestAnimationFrame(function () { requestAnimationFrame(function () { items.forEach(function (el) { io.observe(el); }); }); });
  }

  // 2. Header turns solid and the bottom call bar slides in once the first screen is passed
  var header = doc.querySelector("[data-header]");
  var hero = doc.getElementById("hero");
  var bar = doc.querySelector("[data-callbar]");
  if (hero && hasIO) {
    new IntersectionObserver(function (entries) {
      var past = !entries[0].isIntersecting;
      if (header) header.classList.toggle("is-solid", past);
      if (bar) bar.classList.toggle("is-shown", past);
    }, { rootMargin: "-72px 0px 0px 0px", threshold: 0 }).observe(hero.querySelector(".hero__grid") || hero);
  } else if (bar) {
    bar.classList.add("is-shown");
  }

  // 3. Full-screen mobile menu
  var menu = doc.querySelector("[data-menu]");
  var opener = doc.querySelector("[data-menu-open]");
  function closeMenu(restore) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    doc.documentElement.classList.remove("menu-open");
    if (opener) opener.setAttribute("aria-expanded", "false");
    if (restore && opener) opener.focus();
  }
  if (menu && opener) {
    opener.addEventListener("click", function () {
      menu.hidden = false;
      doc.documentElement.classList.add("menu-open");
      opener.setAttribute("aria-expanded", "true");
      var first = menu.querySelector(".menu__links a");
      if (first) first.focus();
    });
    menu.querySelector("[data-menu-close]").addEventListener("click", function () { closeMenu(true); });
    menu.querySelectorAll("[data-menu-link]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href") || "";
        var target = id.charAt(0) === "#" ? doc.querySelector(id) : null;
        closeMenu(false);
        if (target) {
          e.preventDefault();
          var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          requestAnimationFrame(function () {
            target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
            if (history.replaceState) history.replaceState(null, "", id);
          });
        }
      });
    });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(true); });
    window.matchMedia("(min-width: 1100px)").addEventListener("change", function (m) { if (m.matches) closeMenu(false); });
  }

  // 4. Price groups: accordion on narrow screens, always open on wide ones
  var groups = doc.querySelectorAll("[data-group]");
  var wide = window.matchMedia("(min-width: 900px)");
  function syncGroups(first) {
    groups.forEach(function (g) {
      if (wide.matches) g.open = true;
      else if (first) g.open = false;
    });
  }
  groups.forEach(function (g) {
    g.querySelector("summary").addEventListener("click", function (e) { if (wide.matches) e.preventDefault(); });
  });
  syncGroups(true);
  wide.addEventListener("change", function () { syncGroups(true); });

  // 5. Reviews: one quote at a time, no autoplay
  var sw = doc.querySelector("[data-review-switch]");
  if (sw) {
    sw.hidden = false;
    var btns = sw.querySelectorAll("[data-review-btn]");
    var quotes = doc.querySelectorAll("[data-review]");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var i = b.getAttribute("data-review-btn");
        btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        quotes.forEach(function (q) {
          var on = q.getAttribute("data-review") === i;
          q.classList.toggle("is-active", on);
          q.setAttribute("aria-hidden", String(!on));
        });
      });
    });
    quotes.forEach(function (q) { q.setAttribute("aria-hidden", String(!q.classList.contains("is-active"))); });
  }

  // 6. Request form: sending is not built in this version — never pretend it was sent
  var form = doc.querySelector("[data-demo-form]");
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
})();
