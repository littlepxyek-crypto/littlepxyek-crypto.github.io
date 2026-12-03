/* Hahaweek — Jurnal Lapangan behaviors: catatan filters + copy buttons. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Catatan category filters */
  var filters = document.querySelectorAll(".x-filter[data-filter]");
  var posts = document.querySelectorAll(".x-post[data-cat]");
  if (filters.length && posts.length) {
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var want = btn.getAttribute("data-filter");
        filters.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        posts.forEach(function (post) {
          var show = want === "semua" || post.getAttribute("data-cat") === want;
          post.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* Scroll reveal */
  var targets = document.querySelectorAll(".section, .cards > div, .cards > article, .callout, .x-strip, .x-sub, .stats, .timeline li, .step");
  if ("IntersectionObserver" in window && targets.length) {
    targets.forEach(function (el) { el.classList.add("rv"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px 10% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* Copy buttons in code blocks */
  document.querySelectorAll(".x-code").forEach(function (box) {
    var btn = box.querySelector(".x-copy");
    var code = box.querySelector("code");
    if (!btn || !code) return;
    btn.addEventListener("click", function () {
      var text = code.innerText;
      function done() {
        var old = btn.textContent;
        btn.textContent = "Tersalin";
        setTimeout(function () { btn.textContent = old; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* noop */ }
        document.body.removeChild(ta);
        done();
      }
    });
  });
})();
