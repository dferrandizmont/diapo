/* Diapo web: progressive enhancement. The page works the same without this file.
   The screenshots (data-tour) become one screen at a time: a row of keys to pick it from 761 px, and a swipeable row of centred cards under
   that width, with a hint and dots. The keys follow the ARIA tabs pattern (roving tabindex, arrows, Home and End) and the panel is the text next
   to the picture. Nothing moves by itself, so there is nothing to pause; with "reduce motion" the switch is instant (CSS).
   No storage and no network. */
(function () {
  "use strict";
  var tour = document.querySelector("[data-tour]");
  var list = tour && tour.querySelector(".tour-list");
  if (!list || typeof window.matchMedia !== "function") return;

  var slides = Array.prototype.slice.call(list.children);
  var label = tour.getAttribute("data-label") || "";
  var wide = window.matchMedia("(min-width: 761px)");
  var nav = null, tabs = [], current = 0;

  var select = function (index, focus) {
    var previous = current;
    current = index;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-on", i === index);
      slide.classList.toggle("is-out", i === previous && i !== index);
      slide.inert = i !== index; /* the outgoing panel is not focusable while it fades */
    });
    tabs.forEach(function (tab, i) {
      tab.setAttribute("aria-selected", i === index ? "true" : "false");
      tab.tabIndex = i === index ? 0 : -1;
    });
    if (focus) tabs[index].focus();
  };

  /* Wide screens: the keys, one screen at a time. */
  var build = function () {
    nav = document.createElement("div");
    nav.className = "tour-nav";
    nav.setAttribute("role", "tablist");
    if (label) nav.setAttribute("aria-label", label);
    list.setAttribute("role", "none");
    slides.forEach(function (slide, i) {
      var panel = slide.querySelector(".slide-txt");
      var tab = document.createElement("button");
      var num = document.createElement("span");
      var name = document.createElement("span");
      tab.type = "button";
      tab.className = "key tour-tab";
      tab.id = "tour-tab-" + i;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", "tour-panel-" + i);
      num.className = "lcd n";
      num.setAttribute("aria-hidden", "true");
      num.textContent = (i < 9 ? "0" : "") + (i + 1);
      name.textContent = panel.querySelector(".silk").textContent;
      tab.appendChild(num);
      tab.appendChild(name);
      tab.addEventListener("click", function () { select(i, false); });
      nav.appendChild(tab);
      tabs.push(tab);
      slide.setAttribute("role", "none");
      slide.removeAttribute("tabindex");
      panel.id = "tour-panel-" + i;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;
    });
    nav.addEventListener("keydown", function (event) {
      var to = null, n = tabs.length;
      if (event.key === "ArrowRight") to = (current + 1) % n;
      else if (event.key === "ArrowLeft") to = (current - 1 + n) % n;
      else if (event.key === "Home") to = 0;
      else if (event.key === "End") to = n - 1;
      if (to === null) return;
      event.preventDefault();
      select(to, true);
    });
    tour.insertBefore(nav, list);
    tour.classList.add("tour-on", "tour-boot");
    select(current, false);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { tour.classList.remove("tour-boot"); });
    });
  };

  var teardown = function () {
    var hadFocus = nav && nav.contains(document.activeElement);
    tour.classList.remove("tour-on", "tour-boot");
    if (nav) nav.parentNode.removeChild(nav);
    nav = null;
    tabs = [];
    list.removeAttribute("role");
    slides.forEach(function (slide) {
      var panel = slide.querySelector(".slide-txt");
      slide.classList.remove("is-on", "is-out");
      slide.inert = false;
      slide.removeAttribute("role");
      ["id", "role", "aria-labelledby", "tabindex"].forEach(function (a) { panel.removeAttribute(a); });
    });
    return hadFocus;
  };

  /* Phones: the hint ("Swipe") and one dot per screen, under the row. They are decoration: the row itself is the control. */
  var hint = null, dots = [];
  var markDot = function () {
    dots.forEach(function (d, i) { d.classList.toggle("is-on", i === current); });
  };
  var buildHint = function () {
    var text = tour.getAttribute("data-hint");
    if (hint || !text) return;
    var wrap = document.createElement("span");
    var word = document.createElement("span");
    hint = document.createElement("p");
    hint.className = "tour-hint";
    hint.setAttribute("aria-hidden", "true");
    wrap.className = "tour-dots";
    dots = slides.map(function () { var d = document.createElement("span"); wrap.appendChild(d); return d; });
    word.className = "silk";
    word.textContent = text;
    hint.appendChild(wrap);
    hint.appendChild(word);
    tour.appendChild(hint);
    markDot();
  };
  var removeHint = function () {
    if (hint && hint.parentNode) hint.parentNode.removeChild(hint);
    hint = null;
    dots = [];
  };

  /* Distance of a screen's centre to the centre of the row. */
  var offset = function (slide) {
    var s = slide.getBoundingClientRect(), l = list.getBoundingClientRect();
    return (s.left + s.width / 2) - (l.left + l.width / 2);
  };

  /* Phones: scroll to the chosen screen, centred (no animation); if the focus was on a key that is gone, put it on that screen. */
  var showCurrent = function (focus) {
    var slide = slides[current];
    if (!slide) return;
    var left = list.scrollLeft + offset(slide);
    if (typeof list.scrollTo === "function") list.scrollTo({ left: left, top: 0, behavior: "instant" });
    else list.scrollLeft = left;
    if (focus) { slide.tabIndex = -1; slide.focus({ preventScroll: true }); }
    markDot();
  };

  /* Remember which screen is in view, so a change of width keeps it, and light its dot. */
  var settle = 0;
  list.addEventListener("scroll", function () {
    if (nav || settle) return;
    settle = window.requestAnimationFrame(function () {
      settle = 0;
      if (nav) return; /* the tabs were built meanwhile: the slides are display: contents and measure zero */
      var best = current, gap = Infinity;
      slides.forEach(function (slide, i) {
        var d = Math.abs(offset(slide));
        if (d < gap) { gap = d; best = i; }
      });
      current = best;
      markDot();
    });
  }, { passive: true });

  var apply = function () {
    if (wide.matches) {
      tour.classList.remove("tour-swipe");
      list.removeAttribute("tabindex");
      list.removeAttribute("aria-label");
      removeHint();
      if (!nav) build();
    } else {
      var hadFocus = false;
      if (nav) hadFocus = teardown();
      tour.classList.add("tour-swipe");
      list.tabIndex = 0;
      if (label) list.setAttribute("aria-label", label);
      buildHint();
      showCurrent(hadFocus);
    }
  };
  apply();
  if (wide.addEventListener) wide.addEventListener("change", apply);
  else if (wide.addListener) wide.addListener(apply);
})();
