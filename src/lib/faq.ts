export const qa: [string, string][] = [
  ['Does it need an internet connection?', 'No. The icons are bundled with each package, so rendering and search never make a network request. IconTree has no REST API and no hosted icon service.'],
  ['Which platforms are supported?', 'React (npm), Android with Jetpack Compose (Kotlin, via JitPack), Flutter (pub.dev, covering Android, iOS, web and desktop) and the browser (UMD or ESM from a CDN, no bundler).'],
  ['Can I use it without a build step?', 'Yes. Load React and the browser build from jsDelivr, unpkg or cdnjs: use the UMD file and window.IconTreeAnimate, or import the ESM entry, which lazy-loads one chunk per icon. The icons still ship in the package, so there is no icon API.'],
  ['How do I recolor an icon?', 'Pass a color: the color prop in React, color in Compose, color in Flutter. Leave it out and the icon follows your current text or theme color.'],
  ['What is duotone?', 'A second style for 651 of the icons: the same outline with a soft 30% fill under closed shapes, in your one color. Use type="duotone" in React, IconType.Duotone in Kotlin and IconType.duotone in Flutter. Icons made only of open lines have no duotone version.'],
  ['Can I use only a few icons?', 'In React, import single icons by path and your bundler includes only those. The Kotlin and Flutter packages bundle the full set.'],
  ['How do I find an icon name?', 'Use the playground above, or search locally with npx icontree search "arrow right", IconTree.search() in Kotlin, or IconTree.search() in Flutter.'],
  ['Can Claude write IconTree code for me?', 'Yes. Download the IconTree skill from the site, install it in Claude.ai or Claude Code, and Claude will use the right package, props and icon IDs for your project.'],
  ['Is it free?', 'The library code is MIT licensed. You can use it in personal and commercial projects.'],
];
