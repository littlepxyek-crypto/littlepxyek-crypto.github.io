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

  /* Mobile nav toggle: the button states its state */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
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
