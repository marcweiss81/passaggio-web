/* Passaggio website behaviour: mobile menu, current-page marking, latest-APK lookup. */
(function () {
  "use strict";

  const RELEASES_API =
    "https://api.github.com/repos/marcweiss81/passaggio-releases/releases/tags/latest";

  function setupMenu() {
    const button = document.querySelector(".menu-btn");
    const nav = document.querySelector(".nav");
    if (!button || !nav) return;
    button.closest(".site-header").classList.add("menu-ready");
    button.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
      button.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        button.textContent = "Menu";
        button.focus();
      }
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        button.textContent = "Menu";
      });
    });
  }

  function pagePath(url) {
    const path = new URL(url, location.href).pathname.replace(/\/$/, "").replace(/\.html$/, "");
    return path === "/index" ? "/" : path || "/";
  }

  function markCurrentPage() {
    const path = pagePath(location.href);
    document.querySelectorAll(".nav a, .site-footer nav a").forEach(function (link) {
      if (link.origin === location.origin && pagePath(link.href) === path) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function fillDownload() {
    const link = document.getElementById("apk-link");
    if (!link) return;
    fetch(RELEASES_API, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (release) {
        if (!release || !Array.isArray(release.assets)) return;
        const apk = release.assets.find(function (asset) {
          return asset.name === "passaggio.apk" && asset.browser_download_url === link.href;
        });
        if (!apk) return;
        const meta = document.getElementById("apk-meta");
        const uploaded = new Date(apk.updated_at);
        if (meta && Number.isFinite(apk.size) && apk.size > 0 && Number.isFinite(uploaded.getTime())) {
          const date = uploaded.toLocaleDateString("en-AU", {
            day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Sydney"
          });
          meta.textContent = Math.round(apk.size / 1000000) + " MB · Updated " + date;
          meta.hidden = false;
        }
        const checksum = document.getElementById("apk-checksum");
        if (checksum && /^sha256:[a-f0-9]{64}$/i.test(apk.digest || "")) {
          checksum.querySelector("code").textContent = apk.digest.slice(7);
          checksum.hidden = false;
        }
      })
      .catch(function () {
        // The official link and manual checksum instructions also work offline from the API.
      });
  }

  function setYear() {
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
  }

  // A link such as /features.html#songs opens that disclosure section.
  function openLinkedDisclosure() {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.tagName === "DETAILS") target.open = true;
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupMenu();
    openLinkedDisclosure();
    markCurrentPage();
    fillDownload();
    setYear();
  });
  window.addEventListener("hashchange", openLinkedDisclosure);
})();
