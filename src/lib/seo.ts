import { qa } from './faq';
import { links } from './links';

export const SITE = 'https://icontree.cosmoscope.workers.dev';
export const title = 'IconTree: Animated Icons for React, Kotlin, Flutter and the Browser';
export const description =
  'IconTree is an offline library of 946 animated Lottie icons (651 also in duotone) for React, Kotlin (Jetpack Compose), Flutter and the browser. Install from npm, JitPack or pub.dev, or load the UMD/ESM build from a CDN with no bundler. Recolor in code, hover and click modes, search.';
export const keywords =
  'IconTree, Icon Tree, icon-tree-animate, animated icons, Lottie icons, animated icon library, React animated icons, Jetpack Compose icons, Flutter animated icons, browser icons, CDN icons, UMD icons, ESM icons, no bundler icons, offline icons, recolorable icons';

const author = { '@type': 'Person', name: 'Hasibul Hasan', url: links.github };

export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'IconTree',
      alternateName: ['Icon Tree', 'icon-tree-animate'],
      description,
      inLanguage: 'en',
      publisher: author,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE}/#software`,
      name: 'IconTree',
      alternateName: ['Icon Tree', 'icon-tree-animate', 'IconTreeKotlin', 'icon_tree_animate'],
      description,
      url: `${SITE}/`,
      image: `${SITE}/og-image.png?v=2`,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'Icon library',
      operatingSystem: 'Web, Android, iOS, Windows, macOS, Linux',
      softwareVersion: '1.0.0',
      license: 'https://opensource.org/licenses/MIT',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      programmingLanguage: ['TypeScript', 'JavaScript', 'Kotlin', 'Dart'],
      downloadUrl: links.npm,
      codeRepository: links.kotlin,
      author,
      sameAs: [links.npm, links.kotlin, links.flutter, links.flutterRepo, links.github],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#faq`,
      mainEntity: qa.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};
