import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTS_PATH = path.join(__dirname, "../data/products.json");
const OUT_DIR = path.join(__dirname, "../public/images/produits");
const PUBLIC_DIR = path.join(__dirname, "../public");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const args = process.argv.slice(2);
const limitIndex = args.indexOf("--limit");
const LIMIT = limitIndex >= 0 ? Number(args[limitIndex + 1]) || Infinity : Infinity;
const CONCURRENCY = 3;

const STOP = new Set([
  "et", "en", "de", "du", "des", "la", "le", "les", "un", "une", "pour", "avec", "sans", "sur", "vers",
  "dans", "par", "au", "aux", "ou", "type", "go", "to", "mo", "ma", "mah", "vrac", "neuve", "neuf",
  "occasion", "petit", "petite", "petits", "grand", "grande", "grands", "modele", "model", "hors",
  "carton", "original", "originale", "copie", "simple", "multiple", "com", "gigas", "elements",
  "fil", "new", "fast", "data", "set", "plus", "pro", "mini", "pc", "tv", "usb", "2en1", "3en1",
  "en1", "2", "3", "4", "1",
]);

const NEG =
  /(logo|icone|icon|schema|diagram|manual|manuel|pdf|driver|treiber|carte mere|motherboard|teardown|disassembly|coloriage|clip ?art|vecteur|vector|illustration stock|stock photo|emoticon|emoji|wallpaper|fond d ecran)/;

const GENERIC_QUERIES = {
  laptop: "ordinateur portable laptop produit",
  mac: "Apple MacBook ordinateur portable",
  tablet: "tablette tactile produit",
  desktop: "ordinateur de bureau desktop PC",
  gaming: "manette de jeu gaming",
  phone: "smartphone téléphone produit",
  headphone: "casque audio écouteurs produit",
  charger: "chargeur ordinateur portable produit",
  cable: "câble USB HDMI produit",
  storage: "clé USB disque dur SSD produit",
  monitor: "écran moniteur ordinateur produit",
  battery: "piles batterie produit",
  accessory: "accessoires informatique souris clavier",
  multimedia: "webcam accessoire multimédia",
};

function norm(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function tokens(value) {
  return norm(value).replace(/[^a-z0-9]+/g, " ").split(" ").filter(Boolean);
}

function sigTokens(name) {
  return [...new Set(tokens(name).filter((t) => t.length >= 2 && !STOP.has(t)))];
}

function slugify(value) {
  return (
    norm(value)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "produit"
  );
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function buildQuery(product) {
  const n = product.nom;
  const low = norm(n);

  switch (product.categorie) {
    case "Laptop":
      return `${n} ordinateur portable`;
    case "MacBook":
      return low.includes("macbook") ? `${n} Apple` : `${n} MacBook Apple`;
    case "Desktop":
      return low.includes("mini") ? `${n} mini PC ordinateur` : `${n} ordinateur de bureau PC`;
    case "Moniteur":
      return `${n} écran moniteur`;
    case "Multimédia":
      if (/^baffle/.test(low)) return `${n} baffle haut parleur enceinte`;
      if (/^combo tv/.test(low)) return `${n} récepteur combo TV`;
      if (/^cle bluetooth/.test(low)) return `clé USB ${n} adaptateur`;
      if (/^port carte memoire/.test(low)) return `${n} lecteur carte mémoire USB`;
      return n;
    case "Stockage":
      if (/^disque dur hdd/.test(low)) return `${n} 2.5 interne`;
      if (/^disque dur m2/.test(low)) return `${n} SSD M.2 NVMe`;
      if (/^ssd/.test(low)) return `${n} SSD interne`;
      if (/^ram laptop/.test(low))
        return `${n} ${low.includes("pc4") ? "DDR4 SODIMM" : "DDR3 SODIMM"}`;
      if (/^ram desktop/.test(low))
        return `${n} ${low.includes("pc4") ? "DDR4 DIMM" : "DDR3 DIMM"}`;
      if (/^cordon/.test(low)) return `câble ${n}`;
      if (/^connecteur disque/.test(low)) return `${n} SATA`;
      return n;
    case "Informatique":
      if (/^clavier flexible/.test(low)) return `${n} silicone`;
      if (/^manchons/.test(low)) return "manchons protection poignet clavier souris";
      if (/^glasse/.test(low)) return "verre trempé téléphone";
      if (/^carte graphique/.test(low)) return `${n} GPU carte`;
      return n;
    case "Chargeur PC":
      if (/^chargeur \d+v/.test(low)) return `${n} adaptateur secteur`;
      return `${n} chargeur laptop ordinateur`;
    case "Chargeur Tel":
      return `${n} chargeur téléphone câble`;
    case "Câble/Vidéo":
      if (/^cable (laptop|desktop)/.test(low)) return `${n} câble alimentation`;
      if (/imprimante|imprimente/.test(low)) return `${n} câble imprimante USB`;
      if (/^cable av /.test(low)) return `${n} câble RCA audio vidéo`;
      if (/^cable 2\.0/.test(low)) return `${n} câble USB 2.0`;
      if (/^cable radio/.test(low)) return `${n} câble antenne radio`;
      if (/^cable jaune-noir/.test(low)) return `${n} câble RCA vidéo`;
      if (/^hoco type-c/.test(low)) return `câble Hoco Type-C`;
      return n;
    case "Audio":
      return n.replace(/^(écouteurs type-c)\s+\1$/i, "$1");
    case "Accessoire":
      if (/^chargeur /.test(low)) return `${n} chargeur ordinateur portable`;
      if (/^cordon /.test(low)) return `${n} câble`;
      if (/^cle usb|^cle \d+ gigas|^calus cle|^faster cle/.test(low)) return `${n} clé USB`;
      if (/^casque p9/.test(low)) return "casque audio P9";
      if (/^casque chat/.test(low)) return "casque audio micro";
      if (/^d7 mini bafle/.test(low)) return "mini baffle enceinte Bluetooth D7";
      if (/^souris/.test(low)) return `${n} souris ordinateur`;
      if (/^clavier/.test(low)) return `${n} clavier ordinateur`;
      if (/^tv box/.test(low)) return "TV Box Android";
      if (/^fer a soud/.test(low)) return "fer à souder électronique";
      if (/^stikers/.test(low)) return "stickers clavier AZERTY";
      if (/^housse laptop/.test(low)) return "housse sacoche laptop";
      if (/^laptop stand/.test(low)) return "support laptop stand";
      if (/^pointeur/.test(low)) return "présentateur pointeur Logitech";
      if (/^rallonge/.test(low)) return `${n} multiprise rallonge`;
      if (/^multimetre/.test(low)) return "multimètre numérique";
      if (/^boitier m2/.test(low)) return "boîtier disque dur M.2 NVMe";
      if (/^boitier iphone/.test(low)) return `coque ${n}`;
      if (/^modem/.test(low)) return "modem 4G WiFi";
      if (/^support tv/.test(low)) return `${n} mural`;
      if (/^ampoule/.test(low)) return "ampoule LED rechargeable emergency";
      if (/cled? \d+ gigas|^cle \d+ gigas/.test(low)) return n.replace(/gigas?/i, "Go");
      return n;
    case "Gaming":
      return low === "manette pc" ? "manette PC jeu" : n;
    case "Batterie":
      if (/^batterie (itel|tecno)/.test(low)) return `${n} téléphone`;
      if (/^batterie samsung/.test(low)) return `${n} tablette téléphone`;
      if (/^batterie dell/.test(low)) return `${n} batterie laptop`;
      if (/^batterie li-ion/.test(low)) return `${n} batterie lipo`;
      return n;
    default:
      return n;
  }
}

function makeHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
    ...(referer ? { Referer: referer } : {}),
  };
}

async function ddgSearch(query) {
  const htmlRes = await fetch(
    `https://duckduckgo.com/?q=${encodeURIComponent(query)}&iax=images&ia=images`,
    { headers: makeHeaders(), signal: AbortSignal.timeout(15000) }
  );
  if (!htmlRes.ok) throw new Error(`ddg html ${htmlRes.status}`);
  const html = await htmlRes.text();
  const vqd = html.match(/vqd=["']?([\d-]+)/)?.[1];
  if (!vqd) throw new Error("vqd introuvable");
  const res = await fetch(
    `https://duckduckgo.com/i.js?l=fr-fr&o=json&q=${encodeURIComponent(query)}&vqd=${vqd}&f=,,,,,&p=1`,
    { headers: { ...makeHeaders("https://duckduckgo.com/"), Accept: "application/json, text/javascript, */*; q=0.01" }, signal: AbortSignal.timeout(15000) }
  );
  if (!res.ok) throw new Error(`ddg i.js ${res.status}`);
  const json = await res.json();
  return (json.results || []).map((r) => ({
    title: r.title || "",
    image: r.image || "",
    thumbnail: r.thumbnail || "",
    width: Number(r.width) || 0,
    height: Number(r.height) || 0,
    page: r.url || "",
  }));
}

function decodeHtml(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

async function bingSearch(query) {
  const res = await fetch(
    `https://www.bing.com/images/search?q=${encodeURIComponent(query)}&form=HDRSC2&first=1&setlang=fr`,
    { headers: makeHeaders(), signal: AbortSignal.timeout(15000) }
  );
  if (!res.ok) throw new Error(`bing ${res.status}`);
  const html = await res.text();
  const out = [];
  const re = /class="iusc"[^>]*?\bm="([^"]+)"/g;
  let match;
  while ((match = re.exec(html))) {
    try {
      const meta = JSON.parse(decodeHtml(match[1]));
      if (meta.murl) {
        out.push({
          title: meta.t || "",
          image: meta.murl,
          thumbnail: meta.turl || "",
          width: Number(meta.mw) || 0,
          height: Number(meta.mh) || 0,
          page: meta.purl || "",
        });
      }
    } catch {
      /* ignore malformed entry */
    }
  }
  return out;
}

async function search(query) {
  try {
    const results = await ddgSearch(query);
    if (results.length) return results;
    throw new Error("ddg vide");
  } catch (error) {
    try {
      return await bingSearch(query);
    } catch (bingError) {
      throw new Error(`${error.message} / ${bingError.message}`);
    }
  }
}

function sniff(buf) {
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf.length > 12 && buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  if (buf.length > 6 && buf.subarray(0, 3).toString("ascii") === "GIF") return "gif";
  return null;
}

async function download(url, referer) {
  const res = await fetch(url, {
    headers: {
      ...makeHeaders(referer),
      Accept: "image/webp,image/png,image/jpeg,image/*;q=0.8,*/*;q=0.5",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`http ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 3500) throw new Error(`trop petit (${buf.length} o)`);
  if (buf.length > 12 * 1024 * 1024) throw new Error(`trop lourd (${buf.length} o)`);
  const ext = sniff(buf);
  if (!ext) throw new Error("format non reconnu");
  return { buf, ext };
}

function rankCandidates(results, product, requireMatch) {
  const toks = product ? sigTokens(product.nom) : [];
  const scored = [];
  for (const result of results) {
    if (!result.image || !/^https?:\/\//i.test(result.image)) continue;
    const w = result.width;
    const h = result.height;
    if (w && h) {
      if (w < 320 || h < 220) continue;
      if (w > 4500 || h > 4500) continue;
      const ar = w / h;
      if (ar < 0.5 || ar > 2.4) continue;
    }
    const text = norm(`${result.title} ${result.page} ${result.image}`);
    let matched = 0;
    for (const t of toks) if (text.includes(t)) matched++;
    if (requireMatch && toks.length > 0 && matched === 0) continue;

    let score = 0;
    if (toks.length) score += (matched / toks.length) * 6 + matched * 1.5;
    if (NEG.test(text)) score -= 6;
    if (w && h) {
      if (w >= 500 && w <= 2000 && h >= 350 && h <= 2000) score += 1.5;
      const ar = w / h;
      if (ar >= 0.7 && ar <= 1.8) score += 1.2;
    }
    if (/\.(jpe?g|png|webp)(\?|$)/i.test(result.image)) score += 0.4;
    if (/logo|icon|sprite|favicon/i.test(result.image)) score -= 4;
    scored.push({ ...result, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored;
}

async function tryDownloadCandidate(candidate) {
  const attempts = [
    { url: candidate.image, referer: candidate.page || undefined },
    candidate.thumbnail ? { url: candidate.thumbnail, referer: undefined } : null,
  ].filter(Boolean);
  let lastError;
  for (const attempt of attempts) {
    try {
      return await download(attempt.url, attempt.referer);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("échec téléchargement");
}

async function fetchProductImage(product) {
  const query = buildQuery(product);
  const results = await search(query);
  const candidates = rankCandidates(results, product, true).slice(0, 8);
  for (const candidate of candidates) {
    try {
      const { buf, ext } = await tryDownloadCandidate(candidate);
      const filename = `${product.id}-${slugify(product.nom)}.${ext}`;
      fs.writeFileSync(path.join(OUT_DIR, filename), buf);
      return { image: `/images/produits/${filename}`, query, bytes: buf.length, source: candidate.page };
    } catch {
      /* essaie le candidat suivant */
    }
  }
  return { image: null, query };
}

const genericCache = new Map();

async function getGenericImage(type) {
  const key = GENERIC_QUERIES[type] ? type : "accessory";
  if (genericCache.has(key)) return genericCache.get(key);
  const query = GENERIC_QUERIES[key];
  let result = null;
  try {
    const results = await search(query);
    const candidates = rankCandidates(results, null, false).slice(0, 8);
    for (const candidate of candidates) {
      try {
        const { buf, ext } = await tryDownloadCandidate(candidate);
        const filename = `generique-${key}.${ext}`;
        fs.writeFileSync(path.join(OUT_DIR, filename), buf);
        result = `/images/produits/${filename}`;
        break;
      } catch {
        /* suivant */
      }
    }
  } catch {
    result = null;
  }
  genericCache.set(key, result);
  return result;
}

async function processProduct(product) {
  try {
    const result = await fetchProductImage(product);
    if (result.image) {
      product.image = result.image;
      return { status: "ok", query: result.query, bytes: result.bytes };
    }
    const generic = await getGenericImage(product.imageType);
    if (generic) {
      product.image = generic;
      return { status: "generique", query: result.query };
    }
    return { status: "echec", query: result.query };
  } catch (error) {
    const generic = await getGenericImage(product.imageType);
    if (generic) {
      product.image = generic;
      return { status: "generique", query: buildQuery(product), error: error.message };
    }
    return { status: "echec", query: buildQuery(product), error: error.message };
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf8"));
  const missing = products.filter(
    (p) => !p.image || (String(p.image).startsWith("/images/produits/") && !fs.existsSync(path.join(PUBLIC_DIR, p.image)))
  );
  const todo = missing.slice(0, LIMIT);
  console.log(`Produits sans image : ${missing.length} | à traiter : ${todo.length}`);

  let done = 0;
  let ok = 0;
  let generique = 0;
  let echec = 0;
  const failures = [];

  async function worker(queue) {
    while (queue.length) {
      const product = queue.shift();
      const outcome = await processProduct(product);
      done++;
      if (outcome.status === "ok") ok++;
      else if (outcome.status === "generique") {
        generique++;
        failures.push(`${product.id} ${product.nom} -> générique (${product.imageType})`);
      } else {
        echec++;
        failures.push(`${product.id} ${product.nom} -> ÉCHEC ${outcome.error || ""}`);
      }
      console.log(
        `[${done}/${todo.length}] ${product.id} ${product.nom} [${product.categorie}] -> ${outcome.status}${outcome.bytes ? ` (${Math.round(outcome.bytes / 1024)} Ko)` : ""}`
      );
      if (done % 10 === 0) {
        fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");
      }
      await sleep(250 + Math.random() * 250);
    }
  }

  const queue = [...todo];
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, () => worker(queue)));

  fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");
  console.log(`\nTerminé : ${done} traités | ${ok} images trouvées | ${generique} génériques | ${echec} échecs`);
  if (failures.length) console.log("Détail :\n" + failures.join("\n"));
}

await main();
