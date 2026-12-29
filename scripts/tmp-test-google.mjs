const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
const query = process.argv[2] || "Chargeur Dell Petit Bout chargeur laptop ordinateur";
const url = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}&hl=fr&gl=fr`;
const res = await fetch(url, {
  headers: {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8",
  },
});
const html = await res.text();
console.log("status", res.status, "len", html.length, "url", res.url);
const fullRe = /https?:\/\/[^"'\s\\]+?\.(?:jpe?g|png|webp)/gi;
const full = [...new Set(html.match(fullRe) || [])];
console.log("full urls", full.length);
console.log(full.slice(0, 10));
const thumbRe = /https?:\/\/encrypted-tbn0\.gstatic\.com\/images\?[^"'\s\\]+/gi;
const thumbs = [...new Set(html.match(thumbRe) || [])];
console.log("thumb urls", thumbs.length);
console.log(thumbs.slice(0, 5));
console.log("has consent", /consent\.google|before you continue/i.test(html));
console.log("has captcha", /captcha|sorry\/index/i.test(html));
