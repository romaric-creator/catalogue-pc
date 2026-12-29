import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTS_PATH = path.join(__dirname, "../data/products.json");
const DB_PATH = process.env.INVENTORY_DB || "C:/Users/FLEXY STORE/Documents/inventory.db";

if (!fs.existsSync(DB_PATH)) {
  console.error(`Base introuvable : ${DB_PATH}`);
  process.exit(1);
}

function norm(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const NAME_FIXES = [
  [/\bdestop\b/gi, "Desktop"],
  [/\bmutiplicateur\b/gi, "Multiplicateur"],
  [/\becou?eturs\b/gi, "Écouteurs"],
  [/\bbleuetooth\b/gi, "Bluetooth"],
  [/\bblutooth\b/gi, "Bluetooth"],
  [/\bwriess\b/gi, "Wireless"],
  [/\blunette\b/gi, "Lunettes"],
  [/\bcle\b/gi, "Clé"],
  [/\bcable\b/gi, "Câble"],
  [/\breseau\b/gi, "Réseau"],
  [/\bvideo\b/gi, "Vidéo"],
  [/\btelecommande\b/gi, "Télécommande"],
  [/\becran\b/gi, "Écran"],
  [/\btelephone\b/gi, "Téléphone"],
  [/\busb\b/gi, "USB"],
  [/\busb3\b/gi, "USB3"],
  [/\bhdmi\b/gi, "HDMI"],
  [/\bvga\b/gi, "VGA"],
  [/\bdvi\b/gi, "DVI"],
  [/\bhdd\b/gi, "HDD"],
  [/\bssd\b/gi, "SSD"],
  [/\bram\b/gi, "RAM"],
  [/\bpc([34])?\b/gi, (m) => m.toUpperCase()],
  [/\btv\b/gi, "TV"],
  [/\brj45\b/gi, "RJ45"],
  [/\bhdtv\b/gi, "HDTV"],
  [/\botg\b/gi, "OTG"],
  [/\bled\b/gi, "LED"],
  [/\blcd\b/gi, "LCD"],
  [/\bcmos\b/gi, "CMOS"],
  [/\bddr([345])\b/gi, (m) => m.toUpperCase()],
  [/\bnvme\b/gi, "NVMe"],
  [/\bm\.2\b/gi, "M.2"],
  [/\bwifi\b/gi, "WiFi"],
  [/\bwi fi\b/gi, "WiFi"],
  [/\biphone\b/gi, "iPhone"],
  [/\bipad\b/gi, "iPad"],
  [/\bairpods?\b/gi, (m) => (m.toLowerCase() === "airpod" ? "AirPod" : "AirPods")],
  [/\bmacbook\b/gi, "MacBook"],
  [/\boraimo\b/gi, "Oraimo"],
  [/\blogs?itech\b/gi, "Logitech"],
  [/\bsamsung\b/gi, "Samsung"],
  [/\blenovo\b/gi, "Lenovo"],
  [/\bhp\b/gi, "HP"],
  [/\basus\b/gi, "Asus"],
  [/\bdell\b/gi, "Dell"],
  [/\bacer\b/gi, "Acer"],
  [/\btoshiba\b/gi, "Toshiba"],
  [/\bhisense\b/gi, "Hisense"],
  [/\bgrundic\b/gi, "Grundig"],
  [/\bdigisat\b/gi, "Digisat"],
  [/\bhoco\b/gi, "Hoco"],
  [/\bcalus\b/gi, "Calus"],
  [/\bfaster\b/gi, "Faster"],
  [/\bsandisk\b/gi, "SanDisk"],
  [/\btoceba?l?\b/gi, "Tocebal"],
  [/\bitel\b/gi, "iTel"],
  [/\bakg\b/gi, "AKG"],
  [/\bjbl\b/gi, "JBL"],
  [/\bps([234])\b/gi, "PS$1"],
  [/\bcanal\s*\+/gi, "Canal+"],
  [/\btype[\s-]?c\b/gi, "Type-C"],
  [/\bma\b/gi, "mAh"],
  [/\bmah\b/gi, "mAh"],
  [/(\d)\s*m\b/gi, "$1m"],
  [/(\d)\s*g\b/gi, "$1G"],
  [/(\d)\s*go\b/gi, "$1 Go"],
  [/(\d)\s*to\b/gi, "$1 To"],
  [/(\d)\s*gb\b/gi, "$1 Go"],
  [/\bgb\b/gi, "GB"],
  [/(\d)\s*wh\b/gi, "$1 Wh"],
  [/(\d)\s*v\b/gi, "$1V"],
  [/(\d)\s*w\b/gi, "$1W"],
  [/(\d)\s*a\b/gi, "$1A"],
  [/\blr\s?(\d+[a-z]?)\b/gi, "LR$1"],
];

function titleCase(str) {
  let out = String(str)
    .toLowerCase()
    .replace(/(^|[\s\-/(])([a-zà-ÿ])/g, (_, p, c) => p + c.toUpperCase());
  for (const [re, rep] of NAME_FIXES) out = out.replace(re, rep);
  return out
    .replace(/\s*\/\s*/g, "/")
    .replace(/\s+/g, " ")
    .trim();
}

function compact(str) {
  return norm(str).replace(/\s+/g, "");
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    prev = cur;
  }
  return prev[n];
}

function similarity(a, b) {
  const max = Math.max(a.length, b.length);
  if (!max) return 1;
  return 1 - levenshtein(a, b) / max;
}

function isNearDuplicate(a, b) {
  const na = norm(a);
  const nb = norm(b);
  if (na === nb) return true;
  const da = (na.match(/\d+/g) || []).join(",");
  const db = (nb.match(/\d+/g) || []).join(",");
  if (da !== db) return false;
  const ta = na.split(" ");
  const tb = nb.split(" ");
  if (ta.length !== tb.length) return false;
  let diffs = 0;
  for (let i = 0; i < ta.length; i++) {
    if (ta[i] === tb[i]) continue;
    diffs++;
    if (diffs > 1) return false;
    if (ta[i].length < 4 || tb[i].length < 4) return false;
    if (levenshtein(ta[i], tb[i]) > 2) return false;
  }
  return diffs === 1;
}

function cleanName(brand, model) {
  const b = String(brand || "").trim();
  const m = String(model || "").trim();
  if (!b && !m) return "";
  if (!m) return titleCase(b);
  if (!b) return titleCase(m);

  const nb = norm(b);
  const nm = norm(m);
  if (!nb) return titleCase(m);
  if (!nm) return titleCase(b);
  if (nb === nm) return titleCase(b.length >= m.length ? b : m);
  if (similarity(nb, nm) >= 0.92) return titleCase(m.length >= b.length ? m : b);

  const cb = compact(b);
  const cm = compact(m);
  if (cm.includes(cb)) return titleCase(m);
  if (cb.includes(cm)) return titleCase(b);

  const bt = nb.split(" ");
  const mt = nm.split(" ");
  const mset = new Set(mt);
  const bset = new Set(bt);
  if (bt.every((t) => mset.has(t))) return titleCase(m);
  if (mt.every((t) => bset.has(t))) return titleCase(b);

  let overlap = 0;
  for (let i = Math.min(bt.length, mt.length); i >= 1; i--) {
    if (bt.slice(-i).join(" ") === mt.slice(0, i).join(" ")) {
      overlap = i;
      break;
    }
  }
  if (overlap === mt.length) return titleCase(b);
  return titleCase(overlap > 0 ? `${b} ${mt.slice(overlap).join(" ")}` : `${b} ${m}`);
}

function mapCategory(category, name) {
  const n = norm(name);
  if (category === "Laptops") {
    if (/videoprojecteur|projecteur/.test(n)) return "Multimédia";
    if (/macbook|apple/.test(n)) return "MacBook";
    if (/desktop/.test(n)) return "Desktop";
    return "Laptop";
  }
  const map = {
    Accessoire: "Accessoire",
    "Câbles & Vidéo": "Câble/Vidéo",
    Stockage: "Stockage",
    "Chargeurs PC": "Chargeur PC",
    Informatique: "Informatique",
    "Chargeurs Tel": "Chargeur Tel",
    "Piles & Énergie": "Batterie",
    Audio: "Audio",
    Multimédia: "Multimédia",
    Téléphonie: "Téléphonie",
    Batteries: "Batterie",
    Moniteurs: "Moniteur",
    Gaming: "Gaming",
    Rallonges: "Accessoire",
    Outils: "Accessoire",
  };
  return map[category] || "Accessoire";
}

function mapImageType(category, name) {
  const n = norm(name);
  if (category === "Laptop" || category === "Laptop Pro" || category === "Laptop 2-en-1") return "laptop";
  if (category === "MacBook") return "mac";
  if (category === "Desktop") return "desktop";
  if (category === "Tablette") return "tablet";
  if (category === "Gaming") return "gaming";
  if (category === "Audio") return /micro/.test(n) ? "accessory" : "headphone";
  if (category === "Chargeur PC" || category === "Chargeur Tel") return "charger";
  if (category === "Câble/Vidéo") return "cable";
  if (category === "Stockage") return /cordon|cable/.test(n) ? "cable" : "storage";
  if (category === "Moniteur") return "monitor";
  if (category === "Batterie") return "battery";
  if (category === "Multimédia") return "multimedia";
  if (category === "Téléphonie") {
    if (/power ?bank/.test(n)) return "battery";
    if (/cordon|cable/.test(n)) return "cable";
    return "phone";
  }
  if (/airpods?|casque|ecouteur/.test(n)) return "headphone";
  if (/cle usb|disque dur|\bssd\b|\bram\b/.test(n)) return "storage";
  if (/chargeur/.test(n)) return "charger";
  if (/cable|cordon|adaptateur/.test(n)) return "cable";
  if (/manette/.test(n)) return "gaming";
  if (/webcam|baffle|haut parleur/.test(n)) return "multimedia";
  if (/moniteur/.test(n)) return "monitor";
  if (/batterie|pile/.test(n)) return "battery";
  return "accessory";
}

function buildSpecs(row) {
  const specs = {};
  if (row.state) specs["État"] = row.state;
  if (row.cpu) specs["Processeur"] = titleCase(row.cpu);
  if (row.ram) specs["RAM"] = /go|gb/i.test(row.ram) ? titleCase(row.ram) : `${row.ram} Go`;
  if (row.storage) specs["Stockage"] = /go|gb|to/i.test(row.storage) ? titleCase(row.storage) : `${row.storage} Go`;
  if (row.gpu) specs["Carte graphique"] = titleCase(row.gpu);
  if (row.remarque && String(row.remarque).trim()) specs["Note"] = titleCase(row.remarque);
  return specs;
}

function readDb() {
  const db = new DatabaseSync(DB_PATH, { readOnly: true });
  const rows = db.prepare("SELECT * FROM products ORDER BY id ASC").all();
  db.close();
  return rows.map((r) => ({ ...r }));
}

function loadExisting() {
  if (!fs.existsSync(PRODUCTS_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const existing = loadExisting();
const curated = existing.filter((p) => p && typeof p.id === "number" && p.id < 1000);
const rows = readDb();

const groups = [];
for (const row of rows) {
  const name = cleanName(row.brand, row.model);
  if (!name) continue;
  const categorie = mapCategory(row.category, name);
  const state = row.state || "";
  const nk = norm(name);

  const duplicate = groups.find(
    (g) =>
      g.state === state &&
      (g.nk === nk || (g.categorie === categorie && isNearDuplicate(g.name, name)))
  );
  if (duplicate) {
    duplicate.stock += Number(row.stock) || 0;
    duplicate.ids.push(row.id);
    if (name.length > duplicate.name.length) duplicate.name = name;
    continue;
  }
  groups.push({
    name,
    nk,
    categorie,
    state,
    stock: Number(row.stock) || 0,
    ids: [row.id],
    row,
  });
}

const imported = groups.map((g, i) => ({
  id: 1001 + i,
  nom: g.name,
  categorie: g.categorie,
  image: null,
  imageType: mapImageType(g.categorie, g.name),
  prix: Math.max(0, Number(g.row.sale_price) || 0),
  badge: null,
  specs: buildSpecs(g.row),
  refs: g.ids.map((id) => `DB-${id}`),
  stock: g.stock,
  etat: g.state || "Neuf",
  source: "inventory.db",
}));

const products = [...curated, ...imported];
fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");

const byCat = {};
for (const p of products) byCat[p.categorie] = (byCat[p.categorie] || 0) + 1;
const inactiveCount = rows.filter((r) => Number(r.is_deleted) === 1).length;
console.log(`Base        : ${DB_PATH}`);
console.log(`Lignes DB   : ${rows.length} (dont ${inactiveCount} archivées)`);
console.log(`Groupes DB  : ${imported.length}`);
console.log(`Curated     : ${curated.length}`);
console.log(`Total       : ${products.length}`);
console.log(`Stock DB    : ${imported.reduce((s, p) => s + p.stock, 0)}`);
console.log("Catégories  :", byCat);
