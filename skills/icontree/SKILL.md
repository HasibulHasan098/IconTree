---
name: icontree
description: Add animated, recolorable Lottie icons to an app with IconTree (npm package icon-tree-animate, Kotlin/Jetpack Compose library IconTreeKotlin, Flutter package icon_tree_animate). Use this whenever the user wants animated icons, Lottie icons, hover or click icon animations, icons that recolor at runtime or follow the theme, offline icon sets, or mentions IconTree, icon-tree-animate, TreeIcon or icontree, in React, Next.js, Astro, Vite, Android Compose or Flutter, or in a plain HTML page that loads React from a CDN, even if they never name the library. Covers both styles: outline (946 icons) and duotone (651 icons, `type="duotone"`), and the React browser build for script-tag and ES-module CDN use. Also use it to look up valid icon IDs and to fix IconTree problems such as icons that stay small, icons stuck in the wrong theme color, or a duotone icon that renders blank.
---

# IconTree

IconTree is one set of 946 animated Lottie icons, 651 of which also come in a duotone style, published for three platforms. The icons are bundled in each package, so nothing is fetched at runtime and there is no REST API. Behavior is deliberately identical everywhere: same icon IDs, same four playback modes, same recolor rules.

| Platform | Package | Install |
|---|---|---|
| React | `icon-tree-animate` (npm, or the browser build from a CDN) | `npm install icon-tree-animate` (0.3.2 or newer for duotone and the browser/CDN build) |
| Kotlin, Jetpack Compose | IconTreeKotlin (JitPack) | `implementation("com.github.HasibulHasan098:IconTreeKotlin:1.1.0")` plus `maven("https://jitpack.io")` |
| Flutter | `icon_tree_animate` (pub.dev) | `flutter pub add icon_tree_animate` (1.1.0 or newer for duotone) |

React works with or without a bundler. Bundled apps import the package; a plain HTML page loads React, ReactDOM and the browser build from a CDN and uses `window.IconTreeAnimate` (UMD) or imports the ESM entry. React is never bundled. CDN options: cdnjs, jsDelivr (npm), jsDelivr (GitHub tag), unpkg. See `references/react.md`.

## Workflow

1. **Find the platform.** Read the project (package.json, build.gradle, pubspec.yaml) instead of asking. Then read the matching file in `references/`: `react.md`, `kotlin.md` or `flutter.md`. They hold the exact props, imports and platform pitfalls.
2. **Choose real icon IDs.** Never guess an ID: an unknown ID renders nothing, silently. Run `python scripts/search_icons.py "arrow right"` (terms separated by spaces or commas, matches any term) or `python scripts/search_icons.py --check heart star` to verify IDs. Add `--duotone` to search or check only the 651 duotone icons. The script reads `assets/icon-names.json` and `assets/icon-names-duotone.json` offline.
3. **Write the usage** with the smallest set of props that does the job.
4. **Check the pitfalls** below before declaring it done, because the failure modes are silent or only show up at runtime.

## Outline or duotone

Every icon is available as an **outline** (the default). 651 of them are also available as **duotone**: the same outline plus a 30% opacity fill under closed shapes, in the same single color. Use duotone when the user asks for "duotone", "two-tone", "filled", "soft fill" or "solid-ish" icons.

| Platform | Duotone usage |
|---|---|
| React | `<Icon id="heart" type="duotone" />` or `import HeartDuo from "icon-tree-animate/icons/duotone/heart"` |
| Kotlin | `Icon(id = "heart", type = IconType.Duotone)` |
| Flutter | `TreeIcon(id: 'heart', type: IconType.duotone)` |

- Duotone IDs are a subset: icons made only of open lines (arrows, login/logout, links) or with only tiny closed shapes have no duotone version. A duotone request for an ID outside the subset renders nothing. Check with `search_icons.py --check --duotone <ids>` and pick the nearest duotone alternative, or fall back to the outline.
- There is no true "solid" style. If the user asks for solid, explain that duotone is the filled option and offer it.
- Color, modes, triggers and search behave identically in both styles.

## Concepts shared by all platforms

- **Modes:** `static` (first frame), `loop`, `onClick` (plays once on tap, calls the callback), `hover` (plays once on pointer enter; needs a mouse or stylus, so it does nothing on touch-only phones). Pick `onClick` or `hover` for lists and grids, because many looping icons at once is real drawing cost.
- **Color:** one color tints every solid fill and stroke. If the user gives no color, the icon follows the current text/theme color. Gradients in the artwork are not recolored.
- **External trigger:** to start an `onClick` icon from a different button, use `bindId` (React, the DOM id of the button) or an `IconTrigger` object (Kotlin and Flutter), then call `trigger.play()`.
- **Search and recolor helpers** exist on every platform with the same names: `IconTree.search()` (Kotlin, Flutter), `npx icontree search "..."` (React CLI), `recolorLottie(json, "#hex")` and `getRecoloredLottie(id, json, "#hex")`.

## Pitfalls

- **Icon looks tiny in a large box (React).** `size` sizes the wrapper but not the animation inside. Pass a `className` and add CSS: `.ti > div, .ti svg { width: 100% !important; height: 100% !important; }`.
- **`React is not defined` during server rendering (React 0.2.6 or older).** Fixed in 0.3.0, so upgrade first. If the project is pinned to 0.2.x, add `import React from "react"; globalThis.React ??= React;` at the top of the module that renders `Icon`, or use the per-icon imports, which are not affected.
- **Wrong color after a theme switch (React).** `currentColor` is read once at mount. When the theme can change, pass an explicit hex color and give the icon a `key` that includes the theme so it remounts.
- **Blank icon.** The ID does not exist (or, with `type="duotone"`, is not one of the 651 duotone IDs). Verify it with `--check`. IDs are case sensitive and use hyphens (`arrow-right`, not `arrowRight`).
- **Flutter widget name.** It is `TreeIcon`, not `Icon`, to avoid clashing with Flutter's own `Icon`. The static mode is `IconMode.static`.
- **Kotlin color.** `Color.Unspecified` (the default) follows `LocalContentColor`; pass a real `Color` to override.
- **Bundle size.** Kotlin and Flutter bundle all 946 outline and 651 duotone icons. In React, use per-icon imports when the icon is known at build time; use the generic `Icon` with `id` only when the ID is chosen at runtime, because it includes the whole registry. The CDN ESM build lazy-loads one chunk per icon, so a page downloads only the icons it renders.

## Output

Show the install command (if the package is not yet in the project), the imports, and a minimal usage snippet that matches the project's style (TypeScript or JavaScript, Compose or Flutter idioms). When the user asked for "an icon for X", state which icon IDs you chose so they can swap them.
