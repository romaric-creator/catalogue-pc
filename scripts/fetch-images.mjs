import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTS_PATH = path.join(__dirname, '../data/products.json');
const IMAGES_DIR = path.join(__dirname, '../public/images');

if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR, { recursive: true });

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.5',
};

async function searchBingImage(query) {
  const url = `https://www.bing.com/images/search?q=${encodeURIComponent(query)}&first=1`;
  const res = await fetch(url, { headers: HEADERS });
  const html = await res.text();

  // Extract image URLs from Bing results (murl= contains the original image URL)
  const murlMatches = [...html.matchAll(/murl&quot;:&quot;(https?:\/\/[^&"]+\.(?:jpg|jpeg|png|webp))/gi)];
  if (murlMatches.length > 0) return murlMatches[0][1];

  // Fallback: src2 or imgurl
  const src2Matches = [...html.matchAll(/src2="(https?:\/\/[^"]+\.(?:jpg|jpeg|png|webp))"/gi)];
  if (src2Matches.length > 0) return src2Matches[0][1];

  return null;
}

async function downloadImage(url, filename) {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(filename, buffer);
    return true;
  } catch (e) {
    console.error(`  ✗ Download failed: ${e.message}`);
    return false;
  }
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function main() {
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, 'utf-8'));
  let updated = 0;

  for (const product of products) {
    if (product.image && product.image !== '') {
      console.log(`⏭  Skip ${product.nom} (image already set)`);
      continue;
    }

    const query = `${product.nom} laptop official product photo`;
    console.log(`\n🔍 Searching: "${query}"`);

    const imageUrl = await searchBingImage(query);
    if (!imageUrl) {
      console.log(`  ✗ No image found`);
      continue;
    }

    const ext = imageUrl.split('?')[0].split('.').pop().toLowerCase() || 'jpg';
    const filename = `${slugify(product.nom)}${product.ref ? '-' + product.ref.toLowerCase() : ''}.${ext}`;
    const filepath = path.join(IMAGES_DIR, filename);

    console.log(`  → ${imageUrl.substring(0, 80)}...`);
    const ok = await downloadImage(imageUrl, filepath);

    if (ok) {
      product.image = `/images/${filename}`;
      updated++;
      console.log(`  ✓ Saved: /images/${filename}`);
    }

    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 800));
  }

  fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2));
  console.log(`\n✅ Done — ${updated} images updated in products.json`);
}

main().catch(console.error);
