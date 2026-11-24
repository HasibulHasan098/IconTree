// Regenerates src/data/icons.json from the installed icon-tree-animate package's own icon index.
import { readFileSync, writeFileSync } from 'node:fs';

const names = JSON.parse(
  readFileSync(new URL('../node_modules/icon-tree-animate/scripts/icon-names.json', import.meta.url), 'utf8'),
);
writeFileSync(new URL('../src/data/icons.json', import.meta.url), JSON.stringify(names));
console.log(`Wrote ${names.length} icon ids from icon-tree-animate`);
