// Static site: "build" validates public/ instead of bundling anything.
import { readFile, stat, readdir } from "node:fs/promises";
import { join } from "node:path";
import vm from "node:vm";

const dir = "public";
const errors = [];
const required = [
  "index.html", "legal.html", "privacy.html", "terms.html",
  "styles.css", "data.js", "sites.js", "symbols.js", "i18n.js", "config.js",
  "app.js", "admin.js", "sw.js", "icon.svg", "manifest.webmanifest", "robots.txt", "sitemap.xml"
];
const read = (f) => readFile(join(dir, f), "utf8");
const bytes = async (f) => (await stat(join(dir, f))).size;

for (const f of required) {
  try { await stat(join(dir, f)); } catch { errors.push(`Missing file: ${f}`); }
}
try { await stat("firestore.rules"); } catch { errors.push("Missing file: firestore.rules"); }

/* الترجمة: ar/fr/en متساوية */
const ii = { window: {} };
vm.runInNewContext(await read("i18n.js"), ii);
const dict = ii.window.AZ_I18N;
const langs = ["ar", "fr", "en"];
for (const l of langs) if (!dict?.[l]) errors.push(`Missing language: ${l}`);
const allKeys = new Set(langs.flatMap((l) => Object.keys(dict?.[l] || {})));
for (const key of allKeys) for (const l of langs) if (!(key in (dict?.[l] || {}))) errors.push(`Key "${key}" missing in ${l}`);

/* البيانات: 46 عضوا بصور كاملة، 100 موقع، أكثر من 100 سيمبول */
const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["data.js", "sites.js", "symbols.js"]) vm.runInContext(await read(f), ctx);
const AZ = ctx.AZ;
if (AZ.MEMBERS.length !== 46) errors.push(`Members: ${AZ.MEMBERS.length} != 46`);
const missing = AZ.MEMBERS.filter((m) => !m.photo).map((m) => m.name);
if (missing.length) errors.push(`Members without photo: ${missing.join(", ")}`);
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
if (!AZ.SYMBOLS || AZ.SYMBOLS.length < 100) errors.push(`Symbols: ${AZ.SYMBOLS ? AZ.SYMBOLS.length : 0} < 100`);
if (AZ.SYMBOLS && new Set(AZ.SYMBOLS.map((s) => s.id)).size !== AZ.SYMBOLS.length) errors.push("Duplicate symbol ids");
const symIds = new Set((AZ.SYMBOLS || []).map((s) => s.id));
for (const m of AZ.MEMBERS) for (const s of m.sym || []) if (!symIds.has(s)) errors.push(`Unknown member symbol: ${s}`);
if (!AZ.SERIES || AZ.SERIES.items.length !== 5) errors.push("Series must have 5 items");
if (!AZ.COURSES || AZ.COURSES.length < 1) errors.push("No courses");
if (!AZ.THEMES || AZ.THEMES.length < 5) errors.push("Themes missing");
if (!AZ.BGS || AZ.BGS.length < 11) errors.push("Backgrounds missing");
if (!AZ.LANGS || AZ.LANGS.filter((l) => l.ui).length !== 3) errors.push("UI languages must be ar/fr/en");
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
  for (const m of html.matchAll(/data-i18n(?:-ph|-aria)?="([^"]+)"/g)) {
    if (!allKeys.has(m[1])) errors.push(`${f}: unknown i18n key "${m[1]}"`);
  }
}

/* حجم الصفحة الأولى: الأصول التي تُحمّل فورا (بلا الصور ولا الملفات المؤجلة) */
const core = ["index.html", "styles.css", "data.js", "i18n.js", "config.js", "app.js"];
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
console.log(`Sites: ${AZ.SITES.length}, symbols: ${AZ.SYMBOLS.length} in ${AZ.SYM_GROUPS.length} groups`);
if (errors.length) {
  console.error("\nBuild checks failed:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log("\nAll build checks passed.");
