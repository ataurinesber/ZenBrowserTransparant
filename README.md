# ZenBrowserTransparant

🇬🇧 **English** · 🇫🇷 [Français](README.fr.md)

See-through web pages in [Zen Browser](https://zen-browser.app/), with a **one-click switch per site** for the sites that look broken without a background.

- A small **◐ button** at the bottom-left of every page. Click it to make the current site opaque, click **■** to make it see-through again.
- Keyboard shortcut: **`Alt + Shift + O`**.
- Also available from the **Tampermonkey menu** in the toolbar.
- Your choice is **remembered for each site**.
- The button stays discreet until you hover it, and hides during fullscreen videos.

> Add a screenshot or GIF here.

## How it works

Two parts:

1. **`userContent.css`** makes the main background of every page transparent, so Zen's transparent window shows through. It skips pages whose `<html>` has the class `zen-opaque`.
2. **`zen-transparency-toggle.user.js`** is a Tampermonkey userscript that adds or removes that class on the current site. It also draws the button, listens for the shortcut and stores your choice per site.

## Install

Tested on Linux (Hyprland) with Zen 1.24. Windows: see below (untested).

### 1. Enable transparency in Zen

Open `about:config` and set these to `true`:

| Preference | Why |
|---|---|
| `toolkit.legacyUserProfileCustomizations.stylesheets` | lets Zen load `userContent.css` (all systems) |
| `browser.tabs.allow_transparent_browser` | lets web content be transparent (all systems) |
| `zen.widget.linux.transparency` | transparent window, **Linux only** |

On Linux, your window manager or compositor must support transparency (Hyprland, KDE, GNOME, …).

#### Windows (untested)

The userscript and `userContent.css` are plain JavaScript and CSS, so they behave the same on Windows. What differs is getting **Zen's window itself** to be see-through, otherwise transparent pages only show Zen's background color. On **Windows 11** this uses the Mica backdrop:

- set the two "all systems" preferences above;
- set `widget.windows.mica` to `true`, Firefox's Mica switch;
- if your Zen version has it, set `zen.theme.acrylic-elements` to `true`;
- if the window is still opaque, some users add a rule for `zen` in the third-party tool [MicaForEveryone](https://github.com/MicaForEveryone/MicaForEveryone).

These preference names change between Zen versions and are not officially documented. Check them in your `about:config`. Windows 10 has no Mica, so little or no transparency is expected. If you get it working on Windows, an issue or PR with the exact settings is welcome.

### 2. Add `userContent.css`

1. Open `about:support` and click **Open Folder** next to *Profile Folder*.
2. Create a folder named `chrome` there if it does not exist.
3. Put [`userContent.css`](userContent.css) inside it. If you already have one, append the rules to it.

### 3. Install the userscript

1. Install [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/).
2. Open **[zen-transparency-toggle.user.js](https://raw.githubusercontent.com/ataurinesber/ZenBrowserTransparant/main/zen-transparency-toggle.user.js)**. Tampermonkey shows its install page. Click **Install**.

   Tampermonkey checks this URL for updates.

### 4. Restart Zen

`userContent.css` is only read at startup.

## Usage

| Action | How |
|---|---|
| Make the current site opaque / see-through | click ◐ / ■ at the bottom-left, or `Alt + Shift + O` |
| Same, from the menu | Tampermonkey icon → *Opaque background for this site* |
| Reset a site | toggle it back, or clear the script's storage in Tampermonkey |

### Optional: a global shortcut on Hyprland

This makes `Super + ,` toggle the current tab in Zen, even when Zen is not focused. Hyprland 0.55+ (Lua config):

```lua
hl.bind("SUPER + comma", hl.dsp.send_shortcut({ mods = "ALT SHIFT", key = "o", window = "class:^(zen)$" }),
    { description = "Zen: page background opaque / see-through" })
```

## Customizing

- **Button color and position:** edit the `<style>` block and `left` / `bottom` in `makeButton()` in the userscript.
- **Shortcut:** change the `e.code === "KeyO"` check, for example to `"KeyT"`.
- **Opaque by default:** to make every site start opaque, change `GM_getValue(key, false)` to `GM_getValue(key, true)`.

## Development

The logic is tested with plain Node.js. The browser and Tampermonkey APIs are stubbed:

```bash
node test/test.js
```

## License

This project is open source under the [MIT](LICENSE) license. Copy it, modify it, fork it, ship it in your own dotfiles or mods: no need to ask.
