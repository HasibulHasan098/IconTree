# IconTree: website

Landing page for **IconTree**: 946 animated, recolorable, offline Lottie icons for React, Kotlin and Flutter.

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
