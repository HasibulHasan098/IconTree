// Regenerates src/data/icons.json and src/data/duotone-icons.json from the installed icon-tree-animate package.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f) => JSON.parse(readFileSync(new URL(`../node_modules/icon-tree-animate/scripts/${f}`, import.meta.url), 'utf8'));
const names = read('icon-names.json');
const duotone = read('icon-names-duotone.json');
writeFileSync(new URL('../src/data/icons.json', import.meta.url), JSON.stringify(names));
writeFileSync(new URL('../src/data/duotone-icons.json', import.meta.url), JSON.stringify(duotone));
console.log(`Wrote ${names.length} icon ids and ${duotone.length} duotone ids from icon-tree-animate`);
