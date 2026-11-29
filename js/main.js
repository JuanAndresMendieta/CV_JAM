/* main.js: cambio de idioma y conversación animada del hero.
   Depende de js/i18n.js (window.I18N). */

(function () {
  "use strict";

  var STORAGE_KEY = "jam-lang";
  var WHATSAPP_NUMBER = "573232005614";
  var DEFAULT_LANG = "es";

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var chatBody = document.getElementById("chat-body");
  var chatRun = 0; // identifica la animación activa para poder cancelarla

  /* ---------- Idioma ---------- */

  function readSavedLang() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* el almacenamiento puede estar bloqueado; no es crítico */
    }
  }

  function detectInitialLang() {
    var saved = readSavedLang();
    if (saved && window.I18N[saved]) return saved;
    var browser = (navigator.language || DEFAULT_LANG).toLowerCase();
    return browser.indexOf("en") === 0 ? "en" : DEFAULT_LANG;
  }

  function translateTexts(t) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n")];
      if (value !== undefined) el.textContent = value;
    });

    // El HTML viene solo de i18n.js (contenido propio del repositorio), no de usuarios.
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n-html")];
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n-aria")];
      if (value !== undefined) el.setAttribute("aria-label", value);
    });
  }

  function updateLinks(t) {
    var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(t["wa.text"]);
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.setAttribute("href", waUrl);
    });
    document.querySelectorAll("[data-cv]").forEach(function (a) {
      a.setAttribute("href", t["cv.href"]);
    });
  }

  function updateLangButtons(lang) {
    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  function applyLanguage(lang, animateChat) {
    var t = window.I18N[lang];
    if (!t) return;

    document.documentElement.lang = lang;
    document.title = t["meta.title"];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t["meta.description"]);

    translateTexts(t);
    updateLinks(t);
    updateLangButtons(lang);
    renderChat(t.chat, animateChat && !prefersReducedMotion);
  }

  /* ---------- Conversación de ejemplo ---------- */

  function buildMessage(role, text) {
    var msg = document.createElement("p");
    msg.className = "msg msg--" + role;

    if (role === "agent") {
      var dots = document.createElement("span");
      dots.className = "msg__dots";
      dots.setAttribute("aria-hidden", "true");
      dots.innerHTML = "<i></i><i></i><i></i>";
      msg.appendChild(dots);
    }

    var content = document.createElement("span");
    content.className = "msg__text";
    content.textContent = text;
    msg.appendChild(content);
    return msg;
  }

  function renderChat(messages, animate) {
    if (!chatBody) return;
    chatRun += 1;
    var run = chatRun;
    chatBody.innerHTML = "";

    var nodes = messages.map(function (m) {
      var node = buildMessage(m[0], m[1]);
      chatBody.appendChild(node);
      return node;
    });

    if (!animate) {
      nodes.forEach(function (n) {
        n.classList.add("is-in");
      });
      return;
    }

    playChat(nodes, run);
  }

  function playChat(nodes, run) {
    var index = 0;

    function step() {
      if (run !== chatRun || index >= nodes.length) return;
      var node = nodes[index];
      var isAgent = node.classList.contains("msg--agent");

      if (!isAgent) {
        node.classList.add("is-in");
        index += 1;
        window.setTimeout(step, 800);
        return;
      }

      var length = node.querySelector(".msg__text").textContent.length;
      var typingTime = Math.min(1900, 700 + length * 14);
      node.classList.add("is-typing");

      window.setTimeout(function () {
        if (run !== chatRun) return;
        node.classList.remove("is-typing");
        node.classList.add("is-in");
        index += 1;
        window.setTimeout(step, 700);
      }, typingTime);
    }

    window.setTimeout(step, 900);
  }

  /* ---------- Inicio ---------- */

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      saveLang(lang);
      applyLanguage(lang, false);
    });
  });

  applyLanguage(detectInitialLang(), true);
})();
