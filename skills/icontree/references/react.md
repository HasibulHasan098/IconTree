# React (icon-tree-animate)

Needs React and react-dom 18 or newer. Ships ESM, CommonJS, TypeScript types and a browser build (UMD + ESM) for CDN use.

```tsx
import Icon from "icon-tree-animate";          // generic: any ID at runtime
import HeartIcon from "icon-tree-animate/icons/heart"; // per-icon: tree-shakeable

<Icon id="heart" size={24} color="#e5484d" mode="onClick" onClick={save} />
<HeartIcon size={24} mode="hover" />
```

Named exports: `Icon`, `recolorLottie`, `getRecoloredLottie`, `iconIds`, `duotoneIconIds`; types `IconId`, `DuotoneIconId`, `IconProps`, `IconType`, `LottieJSON`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `id` | `IconId` | required | Not on per-icon components (fixed by the import path) |
| `type` | `"outline" \| "duotone"` | `"outline"` | `"duotone"` narrows `id` to `DuotoneIconId`; not on per-icon components |
| `size` | number or string | `24` | Wrapper size (see the tiny-icon pitfall in SKILL.md) |
| `color` | string | `"currentColor"` | Hex, or follows the wrapper's CSS `color` |
| `mode` | `"static" \| "loop" \| "onClick" \| "hover"` | `"static"` | |
| `onClick` | `() => void` | none | Called in `onClick` mode |
| `bindId` | string | none | DOM id of another element whose click plays the icon (mode `onClick`); the element must exist when the effect runs |
| `resetAfterPlay` | boolean | `true` | Back to frame 0 after a one-shot |
| `className`, `style` | | | Applied to the wrapper |

Per-icon import paths use the icon ID, e.g. `icon-tree-animate/icons/arrow-right`. Names with unusual characters (`Property 1=linear, Property 2=math`, `aave-(aave)`) are better used through the generic `Icon`.

Duotone (0.3.0+, 651 icons):

```tsx
<Icon id="heart" type="duotone" size={32} color="#e5484d" mode="hover" />
import HeartDuo from "icon-tree-animate/icons/duotone/heart"; // tree-shakeable
```

## Browser and CDN (no bundler)

`dist-browser/` ships a UMD file and an ESM entry. React is never bundled: both builds read the `React` and `ReactDOM` globals, so load React 18+ first. CDN options (all live for `@0.3.2`): cdnjs, jsDelivr (npm), jsDelivr (GitHub tag), unpkg.

UMD, one file (`window.IconTreeAnimate`):

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/icon-tree-animate/0.3.2/icon-tree-animate.min.js"></script>
<script>
  const { Icon } = window.IconTreeAnimate;
  ReactDOM.createRoot(document.getElementById("app")).render(
    React.createElement(Icon, { id: "heart", size: 48, color: "#e5484d", mode: "loop" })
  );
</script>
```

ESM, recommended: each icon is fetched from `chunks/` only when it first renders.

```html
<script type="module">
  import { Icon } from "https://cdnjs.cloudflare.com/ajax/libs/icon-tree-animate/0.3.2/index.js";
  // React and ReactDOM globals must already be loaded
</script>
```

- The ESM entry uses relative imports for its icon chunks, so the CDN must serve the whole `dist-browser/esm/` tree. cdnjs, jsDelivr, and unpkg do; do not copy only `index.js`.
- Equivalent URLs:
  - cdnjs: `https://cdnjs.cloudflare.com/ajax/libs/icon-tree-animate/0.3.2/icon-tree-animate.min.js` (UMD) / `.../0.3.2/index.js` (ESM)
  - jsDelivr npm: `https://cdn.jsdelivr.net/npm/icon-tree-animate@0.3.2/dist-browser/umd/icon-tree-animate.min.js` / `.../dist-browser/esm/index.js`
  - jsDelivr GitHub tag: `https://cdn.jsdelivr.net/gh/HasibulHasan098/icon-tree-npm@v0.3.2/dist-browser/...`
  - unpkg: `https://unpkg.com/icon-tree-animate@0.3.2/dist-browser/umd/icon-tree-animate.min.js` / `.../dist-browser/esm/index.js`
- Use the ESM build when page weight matters; the UMD build includes the whole registry.

CLI: `npx icontree search "arrow right"`.
