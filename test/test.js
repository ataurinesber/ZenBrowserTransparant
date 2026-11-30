// Run with: node test/test.js  (stubs the browser and Tampermonkey APIs)
const assert = require("assert"), fs = require("fs");
const store = {}; const menus = {}; let mid = 0; let keyHandler; const docListeners = {};
const classes = new Set(); const appended = [];
const mkClassList = (set) => ({ toggle: (c, on) => { (on === undefined ? !set.has(c) : on) ? set.add(c) : set.delete(c) }, contains: c => set.has(c) });
const btnClasses = new Set(); let clickHandler;
const btn = { classList: mkClassList(btnClasses), textContent: "", title: "", addEventListener: (t, f) => { clickHandler = f } };
global.location = { hostname: "example.com" };
global.document = {
  readyState: "loading",
  documentElement: { classList: mkClassList(classes), appendChild: (n) => appended.push(n) },
  addEventListener: (t, f) => { docListeners[t] = f },
  createElement: () => ({ style: {}, attachShadow: () => ({ set innerHTML(v) {}, querySelector: () => btn }) }),
};
global.MutationObserver = class { constructor(f){} observe(){} };
global.window = { addEventListener: (t, f) => { keyHandler = f } }; window.top = window; window.self = window;
global.GM_getValue = (k, d) => k in store ? store[k] : d;
global.GM_setValue = (k, v) => { store[k] = v };
global.GM_registerMenuCommand = (label) => { menus[++mid] = label; return mid };
global.GM_unregisterMenuCommand = (id) => { delete menus[id] };
eval(fs.readFileSync(__dirname + "/../zen-transparency-toggle.user.js", "utf8"));
assert.ok(!classes.has("zen-opaque"));
docListeners.DOMContentLoaded();                      // button appears
assert.equal(appended.length, 1); assert.equal(btn.textContent, "◐");
clickHandler({ preventDefault(){}, stopPropagation(){} }); // mouse click
assert.ok(classes.has("zen-opaque")); assert.equal(btn.textContent, "■"); assert.ok(btnClasses.has("on"));
assert.equal(store["opaque:example.com"], true);
const ev = { altKey: true, shiftKey: true, ctrlKey: false, metaKey: false, code: "KeyO", preventDefault(){}, stopPropagation(){} };
keyHandler(ev);                                       // keyboard shortcut
assert.ok(!classes.has("zen-opaque")); assert.equal(btn.textContent, "◐"); assert.equal(store["opaque:example.com"], false);
assert.deepEqual(Object.values(menus), ["Opaque background for this site"]);
console.log("ok: button, shortcut and per-site memory");
