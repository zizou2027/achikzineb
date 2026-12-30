// Static site: "build" validates public/ instead of bundling anything.
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import vm from "node:vm";

const dir = "public";
const errors = [];
const required = [
  "index.html", "privacy.html", "terms.html", "report.html",
  "styles.css", "i18n.js", "app.js", "sw.js", "icon.svg",
  "manifest.webmanifest", "robots.txt", "sitemap.xml"
];

const read = (f) => readFile(join(dir, f), "utf8");

for (const f of required) {
  try { await stat(join(dir, f)); } catch { errors.push(`Missing file: ${f}`); }
}

const sandbox = { window: {} };
vm.runInNewContext(await read("i18n.js"), sandbox);
const dict = sandbox.window.AZ_I18N;
const langs = ["ar", "fr", "en"];
for (const l of langs) if (!dict?.[l]) errors.push(`Missing language: ${l}`);

const allKeys = new Set(langs.flatMap((l) => Object.keys(dict?.[l] || {})));
for (const key of allKeys) {
  for (const l of langs) if (!(key in dict[l])) errors.push(`Key "${key}" missing in ${l}`);
}

for (const f of required.filter((f) => f.endsWith(".html"))) {
  const html = await read(f);
  if (/<table[\s>]/i.test(html)) errors.push(`${f}: tables are not allowed`);
  if (/<video[^>]*autoplay/i.test(html)) errors.push(`${f}: autoplay video is not allowed`);
  if (/fonts\.googleapis|fonts\.gstatic/i.test(html)) errors.push(`${f}: external fonts are not allowed`);
  if (!html.includes("عاشق زينب - النبيلة &amp; البروفسورة / Achik Zineb - Noble &amp; Professore")) {
    errors.push(`${f}: title must contain the exact site name`);
  }
  for (const m of html.matchAll(/data-i18n(?:-ph|-aria)?="([^"]+)"/g)) {
    if (!allKeys.has(m[1])) errors.push(`${f}: unknown i18n key "${m[1]}"`);
  }
}

const index = await read("index.html");
const order = ["site-header", 'class="hero', 'id="categories"', 'id="posts"', 'id="courses"', 'id="archive"', 'id="about"', "site-footer"];
let last = -1;
for (const marker of order) {
  const at = index.indexOf(marker);
  if (at < 0 || at < last) errors.push(`index.html: section order broken at ${marker}`);
  last = at;
}
const categories = (index.match(/class="card cat"/g) || []).length;
if (categories !== 10) errors.push(`index.html: expected 10 categories, found ${categories}`);

try { JSON.parse(await read("manifest.webmanifest")); } catch (e) { errors.push(`manifest.webmanifest: ${e.message}`); }
const sitemap = await read("sitemap.xml");
if (!sitemap.startsWith("<?xml") || !sitemap.includes("</urlset>")) errors.push("sitemap.xml: invalid");

for (const f of ["app.js", "sw.js"]) {
  try { new vm.Script(await read(f), { filename: f }); } catch (e) { errors.push(`${f}: ${e.message}`); }
}

const homepage = ["index.html", "styles.css", "i18n.js", "app.js", "icon.svg", "manifest.webmanifest"];
let bytes = 0;
for (const f of homepage) bytes += (await stat(join(dir, f))).size;
const kb = (bytes / 1024).toFixed(1);
if (bytes > 300 * 1024) errors.push(`Homepage weight ${kb} KB exceeds 300 KB`);

if (errors.length) {
  console.error("Build check failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Build check passed. Homepage weight: ${kb} KB (uncompressed). ${allKeys.size} keys x ${langs.length} languages.`);
