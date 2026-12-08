import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig } from "vite";

// Files the app fetches or references at runtime by URL. Vite only bundles
// what index.html imports, so without this step dist/ would lack the clinical
// data and the service worker and could not be deployed on its own.
const RUNTIME_FILES = [
  "sw.js",
  "_headers",
  "manifest.json",
  "robots.txt",
  "sitemap.xml",
  "googled0691b4cd5fdf202.html",
  "og-image.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "apple-touch-icon.png",
  "favicon-16.png",
  "favicon-32.png",
  "assets/celada.jpeg",
  "shared",
  "screenshots",
  "domains",
  "lexicon/lexicon_bundle.json",
  "OSCE_001–003.json",
  "OSCE_004–OSCE_009.json",
  "OSCE_010–OSCE_015.json",
  "OSCE_016–025.json",
  "OSCE_026–035.json",
];

const copyEntry = (src, dest) => {
  if (statSync(src).isDirectory()) {
    mkdirSync(dest, { recursive: true });
    for (const entry of readdirSync(src)) copyEntry(resolve(src, entry), resolve(dest, entry));
  } else {
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
  }
};

const copyRuntimeFiles = () => ({
  name: "copy-runtime-files",
  apply: "build",
  closeBundle() {
    for (const file of RUNTIME_FILES) {
      const src = resolve(__dirname, file);
      if (existsSync(src)) copyEntry(src, resolve(__dirname, "dist", file));
    }
    // Precaché del service worker: añade los archivos con hash de esta build.
    const sw = resolve(__dirname, "dist/sw.js");
    const built = readdirSync(resolve(__dirname, "dist/assets"))
      .filter(f => !/^manifest-.+\.json$/.test(f))
      .map(f => `  "assets/${f}",`)
      .join("\n");
    const swSrc = readFileSync(sw, "utf8");
    if (!swSrc.includes("/* __VITE_ASSETS__ */")) throw new Error("sw.js: falta el marcador /* __VITE_ASSETS__ */");
    writeFileSync(sw, swSrc.replace("  /* __VITE_ASSETS__ */", built));
    // Vite fingerprints the manifest into assets/, which breaks its relative
    // icon paths; point the page back at the root copy instead.
    const html = resolve(__dirname, "dist/index.html");
    writeFileSync(html, readFileSync(html, "utf8").replace(/href="(?:\.\/|\/)assets\/manifest-[^"]+\.json"/, 'href="manifest.json"'));
    for (const f of readdirSync(resolve(__dirname, "dist/assets"))) {
      if (/^manifest-.+\.json$/.test(f)) rmSync(resolve(__dirname, "dist/assets", f));
    }
  },
});

export default defineConfig({
  // Rutas relativas: la app se sirve en la raíz (examenmental.pages.dev) y también
  // bajo una subruta (herramientaspsiquiatria.com/examen-mental/). Con base "/" el
  // HTML pedía /assets/… a la raíz del dominio y la página quedaba en blanco.
  base: "./",
  plugins: [copyRuntimeFiles()],
});
