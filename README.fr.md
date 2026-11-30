# ZenBrowserTransparant

🇬🇧 [English](README.md) · 🇫🇷 **Français**

Des pages web transparentes dans [Zen Browser](https://zen-browser.app/), avec un **interrupteur en un clic pour chaque site**, pour ceux qui s'affichent mal sans fond.

- Un petit **bouton ◐** en bas à gauche de chaque page. Clique dessus pour rendre le site opaque, puis sur **■** pour le rendre de nouveau transparent.
- Raccourci clavier : **`Alt + Maj + O`**.
- Aussi disponible dans le **menu de Tampermonkey**, dans la barre d'outils.
- Ton choix est **retenu pour chaque site**.
- Le bouton reste discret tant que tu ne passes pas la souris dessus, et il se cache pendant les vidéos en plein écran.

> Ajoute ici une capture d'écran ou un GIF.

## Comment ça marche

Deux morceaux :

1. **`userContent.css`** rend transparent le fond principal de toutes les pages, pour que la fenêtre transparente de Zen se voie derrière. Il ignore les pages dont la balise `<html>` a la classe `zen-opaque`.
2. **`zen-transparency-toggle.user.js`** est un script Tampermonkey qui ajoute ou retire cette classe sur le site actuel. Il affiche aussi le bouton, écoute le raccourci et retient ton choix pour chaque site.

## Installation

Testé sous Linux (Hyprland) avec Zen 1.24. Windows : voir plus bas (non testé).

### 1. Activer la transparence dans Zen

Ouvre `about:config` et passe ces réglages à `true` :

| Réglage | À quoi il sert |
|---|---|
| `toolkit.legacyUserProfileCustomizations.stylesheets` | permet à Zen de charger `userContent.css` (tous systèmes) |
| `browser.tabs.allow_transparent_browser` | permet aux pages web d'être transparentes (tous systèmes) |
| `zen.widget.linux.transparency` | fenêtre transparente, **Linux uniquement** |

Sous Linux, ton gestionnaire de fenêtres doit gérer la transparence (Hyprland, KDE, GNOME…).

#### Windows (non testé)

Le script et `userContent.css` ne sont que du JavaScript et du CSS : ils marchent de la même façon sous Windows. Ce qui change, c'est de rendre **la fenêtre de Zen elle-même** transparente. Sinon, les pages transparentes n'affichent que la couleur de fond de Zen. Sous **Windows 11**, ça passe par l'effet Mica :

- active les deux réglages « tous systèmes » du tableau ci-dessus ;
- passe `widget.windows.mica` à `true` : c'est le réglage de Firefox pour Mica ;
- si ta version de Zen l'a, passe `zen.theme.acrylic-elements` à `true` ;
- si la fenêtre reste opaque, certains ajoutent une règle pour `zen` dans l'outil [MicaForEveryone](https://github.com/MicaForEveryone/MicaForEveryone), qui n'est pas lié à Zen.

Ces noms de réglages changent d'une version de Zen à l'autre et ne sont pas documentés officiellement : vérifie-les dans ton `about:config`. Windows 10 n'a pas Mica, donc la transparence y sera faible ou absente. Si tu arrives à le faire marcher sous Windows, une issue ou une PR avec les réglages exacts est bienvenue.

### 2. Ajouter `userContent.css`

1. Ouvre `about:support` et clique sur **Ouvrir le dossier**, à côté de *Dossier du profil*.
2. Crée un dossier `chrome` à cet endroit s'il n'existe pas.
3. Mets [`userContent.css`](userContent.css) dedans. Si tu en as déjà un, ajoute ces règles à la fin.

### 3. Installer le script

1. Installe [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/).
2. Ouvre **[zen-transparency-toggle.user.js](https://raw.githubusercontent.com/ataurinesber/ZenBrowserTransparant/main/zen-transparency-toggle.user.js)**. Tampermonkey affiche sa page d'installation : clique sur **Installer**.

   Tampermonkey se sert de ce lien pour les mises à jour.

### 4. Redémarrer Zen

`userContent.css` n'est lu qu'au démarrage.

## Utilisation

| Action | Comment |
|---|---|
| Rendre le site actuel opaque / transparent | clic sur ◐ / ■ en bas à gauche, ou `Alt + Maj + O` |
| Pareil, depuis le menu | icône Tampermonkey → *Opaque background for this site* |
| Remettre un site par défaut | rebascule-le, ou vide le stockage du script dans Tampermonkey |

Les textes du bouton et du menu sont en anglais.

### En option : un raccourci global sous Hyprland

Avec ce réglage, `Super + ,` bascule l'onglet actuel de Zen, même quand Zen n'est pas au premier plan. Pour Hyprland 0.55 ou plus récent (config en Lua) :

```lua
hl.bind("SUPER + comma", hl.dsp.send_shortcut({ mods = "ALT SHIFT", key = "o", window = "class:^(zen)$" }),
    { description = "Zen : fond du site opaque / transparent" })
```

## Personnaliser

- **Couleur et position du bouton :** modifie le bloc `<style>`, ainsi que `left` et `bottom` dans `makeButton()`, à l'intérieur du script.
- **Raccourci :** change le test `e.code === "KeyO"`, par exemple en `"KeyT"`.
- **Opaque par défaut :** pour que tous les sites commencent opaques, remplace `GM_getValue(key, false)` par `GM_getValue(key, true)`.

## Développement

La logique est testée avec Node.js seul. Les fonctions du navigateur et de Tampermonkey sont simulées :

```bash
node test/test.js
```

## Licence

Ce projet est open source, sous licence [MIT](LICENSE). Tu peux le copier, le modifier, le forker ou l'intégrer à tes propres dotfiles ou mods, sans demander la permission.
