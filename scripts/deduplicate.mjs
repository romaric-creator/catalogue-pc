import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTS_PATH = path.join(__dirname, '../data/products.json');

const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, 'utf-8'));

// Group by: nom + prix + specs stringified
const groups = new Map();

for (const p of products) {
  // Key = model name + price + RAM + storage (what makes two units "the same model")
  const key = `${p.nom}__${p.prix}__${p.specs?.RAM || ''}__${p.specs?.Stockage || ''}`;

  if (!groups.has(key)) {
    groups.set(key, { ...p, refs: p.ref ? [p.ref] : [], stock: 1 });
    delete groups.get(key).ref;
  } else {
    const existing = groups.get(key);
    existing.stock += 1;
    if (p.ref && !existing.refs.includes(p.ref)) {
      existing.refs.push(p.ref);
    }
    // Keep best image (non-empty)
    if (!existing.image && p.image) existing.image = p.image;
  }
}

// Rebuild with clean IDs
const deduped = [...groups.values()].map((p, i) => ({
  id: i + 1,
  ...p,
}));

fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(deduped, null, 2));

console.log(`Avant : ${products.length} entrées`);
console.log(`Après : ${deduped.length} entrées`);
console.log(`\nDoublons fusionnés :`);
deduped.filter(p => p.stock > 1).forEach(p => {
  console.log(`  ${p.nom} (${p.prix.toLocaleString()} FCFA) — ${p.stock} unités [${p.refs.join(', ')}]`);
});
