(function () {
  var statusEl = document.getElementById("copy-status");

  function announce(msg) {
    if (!statusEl) return;
    statusEl.textContent = "";
    window.setTimeout(function () {
      statusEl.textContent = msg;
    }, 10);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(ta);
    }
  }

  function markCopied(btn) {
    var label = btn.querySelector(".copy-label");
    btn.classList.add("copied");
    if (label) label.textContent = "Copied";
    announce("Command copied to clipboard.");
    window.clearTimeout(btn._resetTimer);
    btn._resetTimer = window.setTimeout(function () {
      btn.classList.remove("copied");
      if (label) label.textContent = "Copy";
    }, 1800);
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { markCopied(btn); },
          function () { fallbackCopy(text); markCopied(btn); }
        );
      } else {
        fallbackCopy(text);
        markCopied(btn);
      }
    });
  });

  var toggleGo = document.getElementById("toggle-go-install");
  var goPanel = document.getElementById("go-install-panel");
  if (toggleGo && goPanel) {
    toggleGo.addEventListener("click", function () {
      var open = goPanel.classList.toggle("open");
      toggleGo.setAttribute("aria-expanded", String(open));
    });
  }

  var navToggle = document.getElementById("nav-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
