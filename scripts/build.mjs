// Static site: "build" validates public/ instead of bundling anything.
import { readFile, stat, readdir } from "node:fs/promises";
import { join } from "node:path";
import vm from "node:vm";

const dir = "public";
const errors = [];
const required = [
  "index.html", "legal.html", "privacy.html", "terms.html",
  "styles.css", "data.js", "sites.js", "sym-used.js", "symbols.js", "i18n.js", "firebase-config.js", "config.js", "legal-config.js",
  "app.js", "admin.js", "sw.js", "icon.svg", "manifest.webmanifest", "robots.txt", "sitemap.xml"
];
const read = (f) => readFile(join(dir, f), "utf8");
const bytes = async (f) => (await stat(join(dir, f))).size;

for (const f of required) {
  try { await stat(join(dir, f)); } catch { errors.push(`Missing file: ${f}`); }
}
for (const f of ["firestore.rules", "storage.rules", "firebase.json", "firestore.indexes.json", "api/translate.js", "api/weather.js"]) {
  try { await stat(f); } catch { errors.push(`Missing file: ${f}`); }
}

/* الترجمة: ar/fr/en متساوية */
const ii = { window: {} };
vm.runInNewContext(await read("i18n.js"), ii);
const dict = ii.window.AZ_I18N;
const langs = ["ar", "fr", "en"];
for (const l of langs) if (!dict?.[l]) errors.push(`Missing language: ${l}`);
const allKeys = new Set(langs.flatMap((l) => Object.keys(dict?.[l] || {})));
for (const key of allKeys) for (const l of langs) if (!(key in (dict?.[l] || {}))) errors.push(`Key "${key}" missing in ${l}`);

/* البيانات: 46 عضوا (الصورة تبقى فارغة حتى تصل صورتها)، 100 موقع، أكثر من 100 سيمبول */
const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["data.js", "sites.js", "sym-used.js", "symbols.js"]) vm.runInContext(await read(f), ctx);
const AZ = ctx.AZ;
if (AZ.MEMBERS.length !== 46) errors.push(`Members: ${AZ.MEMBERS.length} != 46`);
const missing = AZ.MEMBERS.filter((m) => !m.photo).map((m) => m.name);
console.log(`Members waiting for a photo (empty slot): ${missing.length}`);
if (AZ.POSTS_SEED.length !== 2) errors.push(`Political seed posts must be exactly 2, got ${AZ.POSTS_SEED.length}`);
for (const p of AZ.POSTS_SEED) {
  if (p.cat !== "siyasa") errors.push(`${p.id}: category must be siyasa`);
  if (p.header !== AZ.POLICY_HEADER) errors.push(`${p.id}: policy header is not verbatim`);
}
if (AZ.POSTS_SEED[0]?.pin !== 1 || AZ.POSTS_SEED[1]?.pin !== 2) errors.push("Posts pin order must be 1 then 2");
if (!/\[\[sym:rainbow-0\]\]/.test(AZ.POSTS_SEED[0]?.body || "")) errors.push("Post 1 rainbow symbol missing");
if (!/\[\[sym:success\]\]/.test(AZ.POSTS_SEED[0]?.body || "")) errors.push("Post 1 success symbol missing");
if (AZ.POSTS_SEED[1]?.title !== "أسماء الوزراء والوزيرات المكونين للحكومة الحديثة 2027/2031") errors.push("Post 2 title is not verbatim");
const literalSymbol = /سيمبول/.test(
  AZ.POSTS_SEED.map((p) => `${p.title} ${p.body}`).join(" ") + AZ.PARTY_LEGEND + AZ.MEMBERS.map((m) => `${m.name} ${m.pos}`).join(" ")
);
if (literalSymbol) errors.push("Literal placeholder word سيمبول must not appear in posts, legend or member list");
for (const m of AZ.MEMBERS) for (const s of m.sym || []) {
  if (!/^(qe|rainbow-0|lantern-1|turntable-1)$/.test(s)) errors.push(`Unexpected member symbol ${s} for ${m.name}`);
}
const photos = AZ.MEMBERS.map((m) => m.photo).filter(Boolean);
if (new Set(photos).size !== photos.length) errors.push("Duplicate member photo paths");
const peopleFiles = await readdir(join(dir, "images/people"));
for (const p of photos) {
  if (!peopleFiles.includes(p.split("/").pop())) errors.push(`Broken photo: ${p}`);
}
const used = new Set(photos.map((p) => p.split("/").pop()));
for (const f of peopleFiles) if (!used.has(f)) errors.push(`Unused photo: ${f}`);

if (!AZ.SITES || AZ.SITES.length !== 100) errors.push(`Sites: ${AZ.SITES ? AZ.SITES.length : 0} != 100`);
if (AZ.SITES && new Set(AZ.SITES.map((s) => s.name)).size !== AZ.SITES.length) errors.push("Duplicate site names");
/* لوحة السيمبول: 120 بالضبط، 30 مجموعة × 4 أشكال مختلفة، وكل اسم عربي واضح */
if (!AZ.SYMBOLS || AZ.SYMBOLS.length !== 120) errors.push(`Symbols: ${AZ.SYMBOLS ? AZ.SYMBOLS.length : 0} != 120`);
if (AZ.SYMBOLS && new Set(AZ.SYMBOLS.map((s) => s.id)).size !== AZ.SYMBOLS.length) errors.push("Duplicate symbol ids");
if (AZ.SYMBOLS && new Set(AZ.SYMBOLS.map((s) => s.svg)).size !== AZ.SYMBOLS.length) errors.push("Duplicate symbol shapes");
if (AZ.SYMBOLS && new Set(AZ.SYMBOLS.map((s) => s.name)).size !== AZ.SYMBOLS.length) errors.push("Duplicate symbol names");
if (!AZ.SYM_GROUPS || AZ.SYM_GROUPS.length !== 30) errors.push(`Symbol groups: ${AZ.SYM_GROUPS ? AZ.SYM_GROUPS.length : 0} != 30`);
for (const g of AZ.SYM_GROUPS || []) {
  const n = (AZ.SYMBOLS || []).filter((s) => s.group === g.id).length;
  if (n !== 4) errors.push(`Symbol group ${g.id}: ${n} != 4`);
}
for (const s of AZ.SYMBOLS || []) {
  if (!/[\u0600-\u06FF]/.test(s.name)) errors.push(`Symbol name is not Arabic: ${s.id}`);
  if (!s.svg || !/^</.test(s.svg)) errors.push(`Symbol has no drawing: ${s.id}`);
}
if (!AZ.SYM_USED || AZ.SYM_USED.length !== 5) errors.push(`Used symbol definitions: ${AZ.SYM_USED ? AZ.SYM_USED.length : 0} != 5`);
const usedIds = ["rainbow-0", "qe", "lantern-1", "turntable-1", "success"];
for (const id of usedIds) {
  const inPanel = (AZ.SYMBOLS || []).find((s) => s.id === id);
  const inUsed = (AZ.SYM_USED || []).find((s) => s.id === id);
  if (!inPanel) errors.push(`Used symbol missing from panel: ${id}`);
  if (!inUsed) errors.push(`Used symbol missing from sym-used.js: ${id}`);
  if (inPanel && inUsed && inPanel.svg !== inUsed.svg) errors.push(`Used symbol drawing differs: ${id}`);
}
const legacy = [];
const symIds = new Set((AZ.SYMBOLS || []).map((s) => s.id));
for (const m of AZ.MEMBERS) for (const s of m.sym || []) if (!symIds.has(s)) errors.push(`Unknown member symbol: ${s}`);
const usedText = AZ.POSTS_SEED.map((p) => `${p.title} ${p.body}`).join(" ") + " " + AZ.PARTY_LEGEND;
for (const m of usedText.matchAll(/\[\[sym:([a-z0-9-]+)\]\]/g)) {
  if (!symIds.has(m[1])) errors.push(`Used symbol definition missing: ${m[1]}`);
}
if (!AZ.SERIES || AZ.SERIES.items.length !== 5) errors.push("Series must have 5 items");
if (!AZ.COURSES || AZ.COURSES.length < 1) errors.push("No courses");
if (!AZ.THEMES || AZ.THEMES.length < 5) errors.push("Themes missing");
if (!AZ.BGS || AZ.BGS.length !== 11) errors.push("Backgrounds must be 11 groups (10 designed + phone)");
for (const g of (AZ.BGS || []).slice(0, 10)) {
  const n = (g.types || []).length;
  if (n < 3 || n > 5) errors.push(`Background group ${g.id}: ${n} types, expected 3-5`);
}
if (!(AZ.BGS || []).some((g) => g.id === "phone")) errors.push("Phone background option is missing");
if (!AZ.LANGS || AZ.LANGS.filter((l) => l.ui).length !== 3) errors.push("UI languages must be ar/fr/en");
if (!AZ.LANGS || AZ.LANGS.length < 30) errors.push("World languages list is too short");
if (!AZ.AD_SLOTS || AZ.AD_SLOTS.length < 6) errors.push("Ad slots missing");
if (AZ.LIMITS.capMonth !== 500) errors.push("Revenue cap must be 500");

/* الصفحات: نفس عنوان الموقع، لا خطوط خارجية، لا فيديو يعمل وحده، وكل مفاتيح data-i18n موجودة */
for (const f of required.filter((x) => x.endsWith(".html"))) {
  const html = await read(f);
  if (/<video[^>]*autoplay/i.test(html)) errors.push(`${f}: autoplay video is not allowed`);
  if (/fonts\.googleapis|fonts\.gstatic/i.test(html)) errors.push(`${f}: external fonts are not allowed`);
  if (!/عاشق زينب - النبيلة &amp; البروفسورة|عاشق زينب - النبيلة & البروفسورة|عاشق زينب، النبيلة والبروفسورة|عاشق زينب، النبيلة &amp; البروفسورة/.test(html)) {
    errors.push(`${f}: must contain the original site name`);
  }
  for (const m of html.matchAll(/data-i18n(?:-ph|-aria|-alt)?="([^"]+)"/g)) {
    if (!allKeys.has(m[1])) errors.push(`${f}: unknown i18n key "${m[1]}"`);
  }
}

/* حجم الصفحة الأولى: الأصول التي تُحمّل فورا (بلا الصور ولا الملفات المؤجلة) */
const indexHtml = await read("index.html");
if (indexHtml.indexOf("/firebase-config.js") === -1) errors.push("index.html must load /firebase-config.js");
if (indexHtml.indexOf("/firebase-config.js") > indexHtml.indexOf("/config.js")) errors.push("firebase-config.js must load before config.js");
if (indexHtml.indexOf("/sym-used.js") === -1) errors.push("index.html must load /sym-used.js");
if (indexHtml.indexOf("/sym-used.js") > indexHtml.indexOf("/app.js")) errors.push("sym-used.js must load before app.js");
if (/<script[^>]+src="\/symbols\.js"/.test(indexHtml)) errors.push("symbols.js must load lazily only when the panel opens");
const core = ["index.html", "styles.css", "data.js", "i18n.js", "firebase-config.js", "config.js", "sym-used.js", "app.js"];
let total = 0;
const sizes = {};
for (const f of core) { sizes[f] = await bytes(f); total += sizes[f]; }
const kb = (n) => (n / 1024).toFixed(1) + " KB";
console.log("Page weight (immediate):");
for (const f of core) console.log(`  ${f}: ${kb(sizes[f])}`);
console.log(`  total: ${kb(total)}`);
console.log(`  deferred: sites.js ${kb(await bytes("sites.js"))}, symbols.js ${kb(await bytes("symbols.js"))}, admin.js ${kb(await bytes("admin.js"))}`);
if (total > 300 * 1024) errors.push(`First page weight ${kb(total)} exceeds 300 KB`);

console.log(`Members: ${AZ.MEMBERS.length}, with photo: ${photos.length}`);
console.log(`Sites: ${AZ.SITES.length}, symbols: ${AZ.SYMBOLS.length} in ${AZ.SYM_GROUPS.length} groups (+${legacy.length} legacy)`);
if (errors.length) {
  console.error("\nBuild checks failed:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log("\nAll build checks passed.");
