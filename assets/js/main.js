/* VILLA EPISKOPOS SEASIDE — site script */
(function () {
  "use strict";
  var doc = document.documentElement;
  var scriptSrc = (document.currentScript && document.currentScript.src) || "";
  var IMG = scriptSrc ? new URL("../img/hero/", scriptSrc).href : "assets/img/hero/";
  doc.classList.remove("no-js");
  document.querySelectorAll(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  /* ---------- Site texts per language ---------- */
  var I18N = {
    "el": {
      "close": "Κλείσιμο",
      "prev": "Προηγούμενη",
      "next": "Επόμενη",
      "sending": "Αποστολή…",
      "details": "Λεπτομέρειες",
      "name": "Παρακαλώ συμπληρώστε το ονοματεπώνυμό σας.",
      "phone": "Παρακαλώ συμπληρώστε έναν έγκυρο αριθμό τηλεφώνου.",
      "email": "Παρακαλώ συμπληρώστε ένα έγκυρο email.",
      "consent": "Παρακαλώ αποδεχτείτε την πολιτική απορρήτου για να συνεχίσετε.",
      "rate": "Έχετε στείλει πολλά μηνύματα σε λίγο χρόνο. Δοκιμάστε αργότερα ή καλέστε μας.",
      "send": "Δυστυχώς το μήνυμα δεν στάλθηκε. Δοκιμάστε ξανά ή επικοινωνήστε μαζί μας τηλεφωνικά ή με email.",
      "invalid": "Κάτι πήγε στραβά. Ανανεώστε τη σελίδα και δοκιμάστε ξανά."
    },
    "en": {
      "close": "Close",
      "prev": "Previous",
      "next": "Next",
      "sending": "Sending…",
      "details": "Details",
      "name": "Please enter your full name.",
      "phone": "Please enter a valid phone number.",
      "email": "Please enter a valid email address.",
      "consent": "Please accept the privacy policy to continue.",
      "rate": "You've sent several messages in a short time. Please try again later or call us.",
      "send": "Sorry, your message couldn't be sent. Please try again or contact us by phone or email.",
      "invalid": "Something went wrong. Please refresh the page and try again."
    },
    "sq": {
      "close": "Mbyll",
      "prev": "E mëparshmja",
      "next": "Tjetra",
      "sending": "Po dërgohet…",
      "details": "Detaje",
      "name": "Ju lutemi shkruani emrin tuaj të plotë.",
      "phone": "Ju lutemi shkruani një numër telefoni të vlefshëm.",
      "email": "Ju lutemi shkruani një adresë email-i të vlefshme.",
      "consent": "Ju lutemi pranoni politikën e privatësisë për të vazhduar.",
      "rate": "Keni dërguar disa mesazhe brenda një kohe të shkurtër. Ju lutemi provoni përsëri më vonë ose na telefononi.",
      "send": "Na vjen keq, mesazhi juaj nuk u dërgua dot. Ju lutemi provoni përsëri ose na kontaktoni me telefon ose email.",
      "invalid": "Diçka shkoi keq. Ju lutemi rifreskoni faqen dhe provoni përsëri."
    },
    "bg": {
      "close": "Затвори",
      "prev": "Предишна",
      "next": "Следваща",
      "sending": "Изпращане…",
      "details": "Подробности",
      "name": "Моля, въведете име и фамилия.",
      "phone": "Моля, въведете валиден телефонен номер.",
      "email": "Моля, въведете валиден имейл адрес.",
      "consent": "Моля, приемете политиката за поверителност, за да продължите.",
      "rate": "Изпратихте няколко съобщения за кратко време. Моля, опитайте отново по-късно или ни се обадете.",
      "send": "За съжаление съобщението Ви не можа да бъде изпратено. Моля, опитайте отново или се свържете с нас по телефона или по имейл.",
      "invalid": "Нещо се обърка. Моля, презаредете страницата и опитайте отново."
    },
    "ru": {
      "close": "Закрыть",
      "prev": "Назад",
      "next": "Вперёд",
      "sending": "Отправка…",
      "details": "Подробнее",
      "name": "Пожалуйста, укажите имя и фамилию.",
      "phone": "Пожалуйста, укажите корректный номер телефона.",
      "email": "Пожалуйста, укажите корректный адрес электронной почты.",
      "consent": "Чтобы продолжить, примите политику конфиденциальности.",
      "rate": "Вы отправили несколько сообщений за короткое время. Попробуйте позже или позвоните нам.",
      "send": "К сожалению, не удалось отправить сообщение. Попробуйте ещё раз или свяжитесь с нами по телефону или электронной почте.",
      "invalid": "Что-то пошло не так. Обновите страницу и попробуйте ещё раз."
    },
    "he": {
      "close": "סגירה",
      "prev": "הקודם",
      "next": "הבא",
      "sending": "שולח…",
      "details": "פרטים",
      "name": "נא להזין שם מלא.",
      "phone": "נא להזין מספר טלפון תקין.",
      "email": "נא להזין כתובת אימייל תקינה.",
      "consent": "יש לאשר את מדיניות הפרטיות כדי להמשיך.",
      "rate": "שלחתם כמה הודעות בזמן קצר. נסו שוב מאוחר יותר או התקשרו אלינו.",
      "send": "מצטערים, לא הצלחנו לשלוח את ההודעה. נסו שוב או צרו איתנו קשר בטלפון או באימייל.",
      "invalid": "משהו השתבש. רעננו את הדף ונסו שוב."
    },
    "de": {
      "close": "Schließen",
      "prev": "Zurück",
      "next": "Weiter",
      "sending": "Wird gesendet …",
      "details": "Details",
      "name": "Bitte geben Sie Ihren vollständigen Namen ein.",
      "phone": "Bitte geben Sie eine gültige Telefonnummer ein.",
      "email": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      "consent": "Bitte akzeptieren Sie die Datenschutzerklärung, um fortzufahren.",
      "rate": "Sie haben in kurzer Zeit mehrere Nachrichten gesendet. Bitte versuchen Sie es später erneut oder rufen Sie uns an.",
      "send": "Ihre Nachricht konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch oder per E-Mail.",
      "invalid": "Etwas ist schiefgelaufen. Bitte laden Sie die Seite neu und versuchen Sie es erneut."
    }
  };
  var LANG = ((doc.lang || "el").toLowerCase().split("-")[0]);
  var T = I18N[LANG] || I18N.en;
  window.SITE_T = T;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header: solid on scroll ---------- */
  var header = document.querySelector(".site-header");
  var mobileBar = document.querySelector(".mobile-bar");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-solid", y > 40);
    if (mobileBar) mobileBar.classList.toggle("is-visible", y > window.innerHeight * 0.6);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) toggle.click();
    });
  }

  /* ---------- Language dropdown: close on outside click / Escape ---------- */
  var more = document.querySelector(".lang-more");
  if (more) {
    document.addEventListener("click", function (e) { if (more.open && !more.contains(e.target)) more.open = false; });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && more.open) { more.open = false; more.querySelector("summary").focus(); }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Home hero slideshow ---------- */
  var slides = document.querySelectorAll(".hero-slide");
  var heroDots = document.querySelectorAll(".hero-dots button");
  if (slides.length > 1) {
    var SLIDE_MS = 6500, idx = 0, timer;
    doc.style.setProperty("--slide-ms", SLIDE_MS + "ms");
    var show = function (n) {
      slides[idx].classList.remove("is-active");
      if (heroDots[idx]) heroDots[idx].classList.remove("is-active");
      idx = (n + slides.length) % slides.length;
      var img = slides[idx].querySelector("img[data-src]");
      if (img) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
      slides[idx].classList.add("is-active");
      if (heroDots[idx]) { void heroDots[idx].offsetWidth; heroDots[idx].classList.add("is-active"); }
      // preload next
      var nxt = slides[(idx + 1) % slides.length].querySelector("img[data-src]");
      if (nxt) { nxt.src = nxt.dataset.src; nxt.removeAttribute("data-src"); }
    };
    var start = function () { clearInterval(timer); if (!reduceMotion) timer = setInterval(function () { show(idx + 1); }, SLIDE_MS); };
    heroDots.forEach(function (d, i) { d.addEventListener("click", function () { show(i); start(); }); });
    var hero = document.querySelector(".hero");
    var sx = 0;
    hero.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) { show(idx + (dx < 0 ? 1 : -1)); start(); }
    }, { passive: true });
    document.addEventListener("visibilitychange", function () { document.hidden ? clearInterval(timer) : start(); });
    window.addEventListener("load", function () { show(0); start(); });
  }

  /* ---------- Villa page slider (legacy markup) ---------- */
  var sliderImg = document.getElementById("Slider-Image");
  if (sliderImg) {
    var images = [
      IMG + "villa-dusk-1920.webp",
      IMG + "living-1920.webp",
      IMG + "pool-sea-1920.webp",
      IMG + "balcony-sea-1920.webp",
      IMG + "pool-day-1920.webp"
    ];
    var cur = 0, vTimer;
    images.forEach(function (s) { var i = new Image(); i.src = s; });
    window.changeSlide = function (n) {
      cur = (n + images.length) % images.length;
      sliderImg.style.opacity = "0";
      setTimeout(function () { sliderImg.src = images[cur]; sliderImg.style.opacity = "1"; }, 350);
      document.querySelectorAll(".Dot").forEach(function (d, i) { d.classList.toggle("Active", i === cur); });
      clearInterval(vTimer); vTimer = setInterval(function () { window.changeSlide(cur + 1); }, 5500);
    };
    var vx = 0, heroEl = document.querySelector(".Hero");
    heroEl.addEventListener("touchstart", function (e) { vx = e.changedTouches[0].clientX; }, { passive: true });
    heroEl.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - vx;
      if (Math.abs(dx) > 50) window.changeSlide(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    if (!reduceMotion) vTimer = setInterval(function () { window.changeSlide(cur + 1); }, 5500);
    document.querySelectorAll(".Dot").forEach(function (d, i) {
      d.setAttribute("role", "button"); d.tabIndex = 0;
      d.addEventListener("click", function () { window.changeSlide(i); });
      d.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); window.changeSlide(i); } });
    });
  }

  /* ---------- Lightbox ---------- */
  var groups = [];
  document.querySelectorAll(".gallery, .mosaic").forEach(function (g) {
    var items = Array.prototype.slice.call(g.querySelectorAll(g.classList.contains("mosaic") ? "a" : "img"));
    if (items.length) groups.push(items);
  });
  if (groups.length) {
    var icon = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; };
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<img alt="">' +
      '<button class="lb-close" aria-label="' + T.close + '">' + icon("M6 6l12 12M18 6L6 18") + "</button>" +
      '<button class="lb-prev" aria-label="' + T.prev + '">' + icon("M15 5l-7 7 7 7") + "</button>" +
      '<button class="lb-next" aria-label="' + T.next + '">' + icon("M9 5l7 7-7 7") + "</button>" +
      '<div class="lb-count"></div>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img"), lbCount = lb.querySelector(".lb-count");
    var list = [], pos = 0, lastFocus = null;
    var srcOf = function (el) { return el.getAttribute("href") || el.currentSrc || el.src; };
    var altOf = function (el) { var i = el.tagName === "IMG" ? el : el.querySelector("img"); return i ? i.alt : ""; };
    var render = function () {
      lbImg.src = srcOf(list[pos]); lbImg.alt = altOf(list[pos]);
      lbCount.textContent = (pos + 1) + " / " + list.length;
    };
    var open = function (items, i) { list = items; pos = i; lastFocus = document.activeElement; render(); lb.classList.add("is-open"); document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); };
    var close = function () { lb.classList.remove("is-open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };
    var step = function (d) { pos = (pos + d + list.length) % list.length; render(); };
    groups.forEach(function (items) {
      items.forEach(function (el, i) {
        if (el.tagName === "IMG") { el.tabIndex = 0; el.setAttribute("role", "button"); }
        el.addEventListener("click", function (e) { e.preventDefault(); open(items, i); });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); open(items, i); } });
      });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
    var tx = 0;
    lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, { passive: true });
  }

  /* ---------- "Show on map" button (villa page) ---------- */
  document.querySelectorAll(".map-button").forEach(function (b) { b.addEventListener("click", function () { openGoogleMaps(); }); });

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-Form");
  if (form) {
    var err = form.querySelector(".form-error");
    var MSG = T;
    var showError = function (code) {
      if (!err) return;
      err.textContent = ["name", "phone", "email", "consent", "rate", "send"].indexOf(code) >= 0 ? MSG[code] : MSG.invalid;
      err.classList.add("is-visible");
    };
    // time trap: measure how long the form was open (a duration, so a wrong clock on the visitor's device doesn't matter)
    var openedAt = performance.now();
    var secs = form.querySelector('input[name="form_secs"]');
    // errors sent back by the server (?error=...)
    var code = new URLSearchParams(location.search).get("error");
    if (code) { showError(code); setTimeout(function () { form.scrollIntoView({ block: "start" }); }, 50); }

    form.addEventListener("submit", function (e) {
      var fields = [["name", "name"], ["phone", "phone"], ["email", "email"], ["gdprConsent", "consent"]];
      for (var i = 0; i < fields.length; i++) {
        var el = document.getElementById(fields[i][0]);
        if (el && !el.checkValidity()) {
          e.preventDefault();
          showError(fields[i][1]);
          el.focus();
          return;
        }
      }
      if (secs) secs.value = Math.floor((performance.now() - openedAt) / 1000);
      var btn = form.querySelector("button[type=submit]");
      if (btn) {
        if (btn.disabled) { e.preventDefault(); return; }   // no double submits
        btn.disabled = true;
        btn.classList.add("is-loading");
        btn.querySelector("span").textContent = T.sending;
      }
    });
    // if the visitor comes back with the browser's Back button, re-enable the button
    window.addEventListener("pageshow", function () {
      var btn = form.querySelector("button[type=submit]");
      if (btn && btn.disabled) { btn.disabled = false; btn.classList.remove("is-loading"); }
    });
  }
})();

/* Kept for pages that still call it inline */
function validateGDPRConsent() { return true; }
function openGoogleMaps() {
  window.open("https://www.google.com/maps?q=38.7719167,20.7223611", "_blank", "noopener");
}

/* ---------- Beaches map (Leaflet + OpenStreetMap) ---------- */
(function () {
  "use strict";
  var el = document.getElementById("beach-map");
  if (!el) return;
  var beaches = Array.prototype.slice.call(document.querySelectorAll(".beach[data-lat]"));
  var markers = {};
  var map = null;

  // Teardrop pin: the tip of the SVG is exactly at the bottom-centre, which is the anchor point
  function pin(cls, label) {
    var big = cls === "villa", w = big ? 38 : 32, h = big ? 50 : 42;
    var svg = '<svg class="map-pin map-pin--' + cls + '" width="' + w + '" height="' + h + '" viewBox="0 0 32 42" aria-hidden="true">' +
      '<path d="M16 41C16 41 31 26.6 31 16A15 15 0 0 0 1 16C1 26.6 16 41 16 41Z"/>' +
      '<text x="16" y="16" text-anchor="middle" dominant-baseline="central">' + label + "</text></svg>";
    return L.divIcon({ className: "map-pin-icon", html: svg, iconSize: [w, h], iconAnchor: [w / 2, h], popupAnchor: [0, -h + 4], tooltipAnchor: [0, -h + 6] });
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(u) { return /^https:\/\//i.test(u) ? esc(u) : "#"; }

  function init() {
    if (map || typeof L === "undefined") return;
    var v = el.dataset.villa.split(",").map(Number);
    map = L.map(el, { scrollWheelZoom: false, zoomControl: true }).setView([38.70, 20.64], 11);
    map.attributionControl.setPrefix(false);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);

    var villa = L.marker(v, { icon: pin("villa", "★"), zIndexOffset: 1000, title: el.dataset.villaName }).addTo(map);
    villa.bindPopup('<div class="map-pop"><strong>' + esc(el.dataset.villaName) + "</strong></div>");
    villa.bindTooltip(el.dataset.villaName, { permanent: true, direction: "right", offset: [6, 0], className: "villa-label" });

    var bounds = [v];
    beaches.forEach(function (b) {
      var ll = [parseFloat(b.dataset.lat), parseFloat(b.dataset.lng)];
      bounds.push(ll);
      var m = L.marker(ll, { icon: pin(b.dataset.sea, b.dataset.n), title: b.dataset.name }).addTo(map);
      var tags = Array.prototype.map.call(b.querySelectorAll(".beach-tags .tag"), function (t) { return t.textContent.trim(); }).join(" · ");
      m.bindPopup('<div class="map-pop"><strong>' + esc(b.dataset.n) + ". " + esc(b.dataset.name) + "</strong><p>" + esc(tags) +
        '</p><a href="#beach-' + b.dataset.n + '">' + esc((window.SITE_T || {}).details || "Details") +
        '</a><a href="' + safeUrl(b.dataset.dir) + '" target="_blank" rel="noopener">' + esc(el.dataset.dirLabel) + " ↗</a></div>");
      m.on("popupopen", function () { m._icon && m._icon.classList.add("is-active"); });
      m.on("popupclose", function () { m._icon && m._icon.classList.remove("is-active"); });
      markers[b.dataset.n] = m;
    });
    map.fitBounds(bounds, { padding: [30, 30] });
    // enable wheel zoom only after the user interacts with the map
    map.once("click focus", function () { map.scrollWheelZoom.enable(); });
  }

  // load the map when it scrolls near the viewport
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); init(); } }, { rootMargin: "300px" });
    io.observe(el);
  } else { window.addEventListener("load", init); }
  window.addEventListener("load", function () { if (el.getBoundingClientRect().top < window.innerHeight + 300) init(); });

  // "Show on map" buttons
  document.querySelectorAll(".js-show-on-map").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      init();
      var n = a.closest(".beach").dataset.n;
      document.getElementById("map-section").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(function () {
        var m = markers[n]; if (!m) return;
        map.flyTo(m.getLatLng(), 14, { duration: 0.8 });
        setTimeout(function () { m.openPopup(); }, 850);
      }, 450);
    });
  });

  // Coast filter
  var btns = document.querySelectorAll(".beach-filter button");
  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var c = btn.dataset.coast;
      btns.forEach(function (x) { x.classList.toggle("is-active", x === btn); });
      var shown = [];
      beaches.forEach(function (b) {
        var on = c === "all" || b.dataset.coast === c;
        b.classList.toggle("is-hidden", !on);
        var m = markers[b.dataset.n];
        if (m && m._icon) m._icon.classList.toggle("is-dim", !on);
        if (on) shown.push([parseFloat(b.dataset.lat), parseFloat(b.dataset.lng)]);
      });
      if (map && shown.length) map.flyToBounds(shown, { padding: [40, 40], maxZoom: 13, duration: 0.7 });
    });
  });
})();

/* ---------- Lefkada: one small map per place ---------- */
(function () {
  "use strict";
  var maps = document.querySelectorAll(".place-map");
  if (!maps.length) return;
  var main = document.querySelector("main[data-villa]");
  var villa = main ? main.dataset.villa.split(",").map(Number) : null;
  var villaName = main ? main.dataset.villaName : "";

  // Teardrop pin: the tip of the SVG is exactly at the bottom-centre, which is the anchor point
  function pin(cls, label) {
    var big = cls === "villa", w = big ? 38 : 32, h = big ? 50 : 42;
    var svg = '<svg class="map-pin map-pin--' + cls + '" width="' + w + '" height="' + h + '" viewBox="0 0 32 42" aria-hidden="true">' +
      '<path d="M16 41C16 41 31 26.6 31 16A15 15 0 0 0 1 16C1 26.6 16 41 16 41Z"/>' +
      '<text x="16" y="16" text-anchor="middle" dominant-baseline="central">' + label + "</text></svg>";
    return L.divIcon({ className: "map-pin-icon", html: svg, iconSize: [w, h], iconAnchor: [w / 2, h], popupAnchor: [0, -h + 4], tooltipAnchor: [0, -h + 6] });
  }
  function make(el) {
    if (el._ready || typeof L === "undefined") return;
    el._ready = true;
    var ll = [parseFloat(el.dataset.lat), parseFloat(el.dataset.lng)];
    var approx = el.dataset.approx === "1";
    var m = L.map(el, { scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false, zoomControl: true, attributionControl: true })
      .setView(ll, parseInt(el.dataset.zoom, 10) || 14);
    m.attributionControl.setPrefix(false);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(m);
    if (approx) L.circle(ll, { radius: 450, color: "#2c7a82", weight: 1.5, fillOpacity: .12 }).addTo(m);
    L.marker(ll, { icon: pin("calm", "●"), title: el.dataset.name }).addTo(m).bindTooltip(el.dataset.name, { direction: "top" });
    if (villa) {
      var v = L.marker(villa, { icon: pin("villa", "★"), title: villaName, zIndexOffset: -100 }).addTo(m);
      v.bindTooltip(villaName, { direction: "top" });
    }
    m.once("click focus", function () { m.scrollWheelZoom.enable(); });
  }
  function ready(fn) { if (typeof L !== "undefined") fn(); else window.addEventListener("load", fn); }
  ready(function () {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); make(en.target); } });
      }, { rootMargin: "250px" });
      maps.forEach(function (el) { io.observe(el); });
    } else { maps.forEach(make); }
  });
})();
