// Vigila que la CSP siga siendo válida: sin manejadores en línea, hash del script
// inline vigente y la misma política en la <meta> de index.html y en _headers.
const { readFileSync, readdirSync } = require("node:fs");
const { createHash } = require("node:crypto");

const errors = [];
const read = (p) => readFileSync(p, "utf8");
const html = read("index.html");

// 1. Sin on*="…" ni style="…" en el HTML que se sirve o que genera el JS.
const sources = ["index.html", ...readdirSync("src").filter((f) => /\.(m?js)$/.test(f)).map((f) => `src/${f}`)];
for (const f of sources) {
  const text = read(f);
  const handler = text.match(/\son[a-z]+\s*=\s*["']/);
  if (handler) errors.push(`${f}: manejador en línea (${handler[0].trim()}). Usa data-action (src/actions.js).`);
  const style = text.match(/<[a-z][^>]*\sstyle\s*=\s*["']/i);
  if (style) errors.push(`${f}: atributo style en el HTML. Usa una clase en style.css o element.style.`);
}

// 2. La meta fija una política; el hash de cada <script> en línea debe estar en ella.
const meta = html.match(/<meta http-equiv="Content-Security-Policy"\s+content="([^"]*)"/);
if (!meta) errors.push("index.html: falta la <meta> de Content-Security-Policy");
const policy = meta ? meta[1].trim() : "";
if (/'unsafe-inline'|'unsafe-eval'/.test(policy)) errors.push("La CSP de index.html contiene 'unsafe-inline' o 'unsafe-eval'.");
for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  const hash = `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`;
  if (!policy.includes(hash)) errors.push(`Script en línea sin hash en la CSP. Añade ${hash} a script-src (index.html y _headers).`);
}

// 3. _headers lleva la misma política (más directivas que una meta no admite).
const header = read("_headers").match(/^\s*Content-Security-Policy:\s*(.+)$/m);
if (!header) errors.push("_headers: falta Content-Security-Policy");
else {
  const norm = (s) => s.split(";").map((d) => d.trim()).filter(Boolean);
  const inHeader = new Set(norm(header[1]));
  for (const d of norm(policy)) if (!inHeader.has(d)) errors.push(`_headers no contiene la directiva «${d}» de la meta.`);
  if (!inHeader.has("frame-ancestors 'none'")) errors.push("_headers: falta frame-ancestors 'none'.");
}

if (errors.length) {
  console.error(`CSP: ${errors.length} incidencia(s)`);
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}
console.log("CSP: 0 incidencias");
