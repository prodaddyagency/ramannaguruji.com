/* Ramanna Guruji site: language switch, menu, videos, reveal, WhatsApp form. */
(function () {
  "use strict";
  var root = document.documentElement;


  /* ---- language: each language is its own page (/ = English, /te/ = Telugu, /kn/ = Kannada)
     so Google can find all three. The text is already in the page; the buttons just move between pages. ---- */
  var PAGES = { en: "/", te: "/te/", kn: "/kn/" };
  var pageLang = root.getAttribute("data-page-lang") || "en";
  var asked = new URLSearchParams(location.search).get("lang");
  if (asked && PAGES[asked] && asked !== pageLang && location.protocol !== "file:") {
    location.replace(PAGES[asked] + location.hash);               // old ?lang=te links still work
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.dataset.lang === pageLang));
    b.addEventListener("click", function () {
      if (b.dataset.lang !== pageLang) location.href = PAGES[b.dataset.lang] + location.hash;
    });
  });

  /* ---- sticky nav: show the small brand once the big crest has scrolled away ---- */
  var hdr = document.querySelector(".hdr"), crest = document.querySelector(".crest");
  function stuck() { hdr.classList.toggle("is-stuck", crest.getBoundingClientRect().bottom < 0); }
  addEventListener("scroll", stuck, { passive: true }); stuck();

  /* ---- phone menu ---- */
  var burger = document.querySelector(".burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* ---- videos: big play button, only one plays at a time ---- */
  var vids = document.querySelectorAll(".vcard video");
  document.querySelectorAll(".vcard").forEach(function (card) {
    var v = card.querySelector("video");
    card.querySelector(".vcard__play").addEventListener("click", function () { v.controls = true; v.play(); });
    v.addEventListener("play", function () {
      card.classList.add("is-playing");
      vids.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });

  /* ---- problem explorer: click / hover a problem to show its picture; auto-plays until touched ---- */
  var pItems = document.querySelectorAll(".px__item"), pPanes = document.querySelectorAll(".px__pane"), pCur = 0, pAuto;
  function showProb(i) {
    pCur = i;
    pItems.forEach(function (b, k) { b.classList.toggle("is-on", k === i); b.setAttribute("aria-selected", String(k === i)); });
    pPanes.forEach(function (f, k) { f.classList.toggle("is-on", k === i); });
  }
  function stopAuto() { clearInterval(pAuto); }
  pItems.forEach(function (b, k) {
    b.addEventListener("click", function () { stopAuto(); showProb(k); });
    b.addEventListener("mouseenter", function () { if (matchMedia("(hover: hover)").matches) { stopAuto(); showProb(k); } });
  });
  if (pItems.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    pAuto = setInterval(function () {
      showProb((pCur + 1) % pItems.length);
      var on = pItems[pCur], list = on.parentElement;
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: on.offsetLeft - 14, behavior: "smooth" });
    }, 3800);
  }

  /* ---- reveal on scroll ---- */
  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("in"); }); }

  /* ---- booking form -> WhatsApp message ---- */
  document.getElementById("book").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim();
    if (!name) { f.name.focus(); return; }
    var text = "Namaskaram Guruji,\nName: " + name +
      "\nBirth details: " + (f.dob.value.trim() || "-") +
      "\nProblem: " + f.topic.value +
      (f.msg.value.trim() ? "\nMessage: " + f.msg.value.trim() : "");
    window.open("https://wa.me/919164497774?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
})();
