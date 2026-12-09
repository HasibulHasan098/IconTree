# IconTree: website

Landing page for **IconTree**: 946 animated, recolorable, offline Lottie icons (plus 651 duotone variants) for React, Kotlin, Flutter and the browser (UMD or ESM from a CDN, no bundler).

- Live site: https://icontree.cosmoscope.workers.dev/
- Single-file CDN demo (cdnjs, jsDelivr, unpkg): https://icontree.cosmoscope.workers.dev/cdn-demo.html

- React / npm: https://www.npmjs.com/package/icon-tree-animate
- Kotlin (Jetpack Compose): https://github.com/HasibulHasan098/IconTreeKotlin
- Flutter: https://pub.dev/packages/icon_tree_animate

The site is built with [Astro](https://astro.build) and renders every icon with the real `icon-tree-animate` package. There is no REST API: icons ship inside each package.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run icons    # refresh src/data/icons.json from the installed icon-tree-animate
```

## Claude skill

`skills/icontree/` is the source of the IconTree skill that the site offers as a download (`public/skill/icontree.skill`). After editing it, repackage with the skill-creator `package_skill` script and replace the file in `public/skill/`.
