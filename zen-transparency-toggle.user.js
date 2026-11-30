// ==UserScript==
// @name         Zen Browser: page transparency toggle
// @namespace    https://github.com/ataurinesber/ZenBrowserTransparant
// @version      2.0
// @description  Turn Zen's see-through page backgrounds on/off per site: floating ◐ button, Alt+Shift+O, or the Tampermonkey menu. Remembered for each site.
// @author       ataurinesber
// @license      MIT
// @homepageURL  https://github.com/ataurinesber/ZenBrowserTransparant
// @downloadURL  https://raw.githubusercontent.com/ataurinesber/ZenBrowserTransparant/main/zen-transparency-toggle.user.js
// @updateURL    https://raw.githubusercontent.com/ataurinesber/ZenBrowserTransparant/main/zen-transparency-toggle.user.js
// @match        *://*/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// ==/UserScript==
(function () {
    "use strict";
    const key = "opaque:" + location.hostname;
    const root = document.documentElement;
    let opaque = GM_getValue(key, false);
    let menuId;

    // Small round button at the bottom-left (inside a Shadow DOM so the site CSS cannot touch it)
    let btn;
    function makeButton() {
        if (window.top !== window.self || btn) return; // not inside iframes
        const host = document.createElement("zen-opaque-toggle");
        host.style.cssText = "all: initial; position: fixed; left: 10px; bottom: 10px; z-index: 2147483647;";
        const shadow = host.attachShadow({ mode: "closed" });
        shadow.innerHTML = `<style>
            button { width: 30px; height: 30px; border-radius: 50%; border: none; cursor: pointer;
                     font: 16px/30px sans-serif; padding: 0; color: #fff; background: #e8609e;
                     box-shadow: 0 2px 8px rgba(0,0,0,.35); opacity: .3; transition: opacity .15s, transform .15s; }
            button:hover { opacity: 1; transform: scale(1.1); }
            button.on { background: #555; }
        </style><button></button>`;
        btn = shadow.querySelector("button");
        btn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); toggle(); });
        root.appendChild(host);
        document.addEventListener("fullscreenchange", () => { host.style.display = document.fullscreenElement ? "none" : ""; });
        apply();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", makeButton);
    else makeButton();

    function apply() {
        root.classList.toggle("zen-opaque", opaque);
        if (btn) {
            btn.textContent = opaque ? "■" : "◐";
            btn.classList.toggle("on", opaque);
            btn.title = opaque ? "Opaque background — click to make this site see-through again (Alt+Shift+O)"
                               : "See-through background — click to make this site opaque (Alt+Shift+O)";
        }
        if (menuId !== undefined) GM_unregisterMenuCommand(menuId);
        menuId = GM_registerMenuCommand(opaque ? "Make this site see-through" : "Opaque background for this site", toggle, "o");
    }
    function toggle() {
        opaque = !opaque;
        GM_setValue(key, opaque);
        apply();
    }

    // Some sites rewrite <html>'s classes: put ours back if it disappears
    new MutationObserver(() => {
        if (root.classList.contains("zen-opaque") !== opaque) root.classList.toggle("zen-opaque", opaque);
    }).observe(root, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("keydown", (e) => {
        if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === "KeyO") {
            e.preventDefault();
            e.stopPropagation();
            toggle();
        }
    }, true);

    apply();
})();
