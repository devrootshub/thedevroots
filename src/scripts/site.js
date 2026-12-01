// Dev Roots — small bits of interaction. No libraries, no tracking.

(function () {
  // ---------- theme toggle ----------
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // ---------- garden filters (only on /blog/index.html) ----------
  var filters = document.querySelector("[data-filters]");
  if (!filters) return;

  var items = Array.prototype.slice.call(document.querySelectorAll("li[data-stage]"));
  var years = Array.prototype.slice.call(document.querySelectorAll("[data-year]"));
  var stageButtons = Array.prototype.slice.call(filters.querySelectorAll("[data-stage]"));
  var menu = filters.querySelector("[data-topic-menu]");
  var menuToggle = filters.querySelector("[data-topic-toggle]");
  var menuLabel = filters.querySelector("[data-topic-label]");
  var menuPop = filters.querySelector("[data-topic-pop]");
  var menuClear = filters.querySelector("[data-topic-clear]");
  var topicButtons = Array.prototype.slice.call(menuPop.querySelectorAll("[data-topic]"));
  var empty = document.querySelector("[data-empty]");

  var params = new URLSearchParams(window.location.search);
  var state = {
    stage: params.get("stage") || "all",
    topic: params.get("topic") || "all",
  };

  function inTopic(li) { return state.topic === "all" || li.getAttribute("data-topic") === state.topic; }
  function inStage(li) { return state.stage === "all" || li.getAttribute("data-stage") === state.stage; }

  function render() {
    // list
    var shown = 0;
    items.forEach(function (li) {
      var ok = inTopic(li) && inStage(li);
      li.hidden = !ok;
      if (ok) shown++;
    });
    years.forEach(function (section) {
      section.hidden = !section.querySelector("li[data-stage]:not([hidden])");
    });
    empty.hidden = shown !== 0;

    // stage chips (counts follow the chosen topic)
    stageButtons.forEach(function (btn) {
      var key = btn.getAttribute("data-stage");
      btn.setAttribute("aria-pressed", String(key === state.stage));
      var count = items.filter(function (li) {
        return inTopic(li) && (key === "all" || li.getAttribute("data-stage") === key);
      }).length;
      var c = btn.querySelector("[data-count]");
      if (c) c.textContent = count;
    });

    // topic pill
    var active = state.topic !== "all";
    menu.classList.toggle("is-active", active);
    menuLabel.textContent = active ? "#" + state.topic : "topic";
    menuClear.hidden = !active;
    topicButtons.forEach(function (b) {
      b.setAttribute("aria-checked", String(b.getAttribute("data-topic") === state.topic));
    });

    // keep the address shareable (e.g. /blog/index.html?stage=growing)
    var q = new URLSearchParams();
    if (state.stage !== "all") q.set("stage", state.stage);
    if (state.topic !== "all") q.set("topic", state.topic);
    var url = window.location.pathname + (q.toString() ? "?" + q.toString() : "");
    window.history.replaceState(null, "", url);
  }

  function openMenu(open) {
    menuPop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    if (open && topicButtons[0]) topicButtons[0].focus();
  }

  stageButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.stage = btn.getAttribute("data-stage");
      render();
    });
  });

  menuToggle.addEventListener("click", function () { openMenu(menuPop.hidden); });

  topicButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-topic");
      state.topic = state.topic === t ? "all" : t;
      openMenu(false);
      menuToggle.focus();
      render();
    });
  });

  menuClear.addEventListener("click", function () {
    state.topic = "all";
    render();
    menuToggle.focus();
  });

  document.addEventListener("click", function (e) {
    if (!menuPop.hidden && !menu.contains(e.target)) openMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menuPop.hidden) { openMenu(false); menuToggle.focus(); }
  });

  render();
})();
