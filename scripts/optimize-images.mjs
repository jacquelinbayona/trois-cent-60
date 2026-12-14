// Convertit assets-src/*.png en WebP (480 w, 960 w et 1600 w) dans src/images/articles/.
// Si une image source manque, un placeholder neutre est généré pour que le build fonctionne.
import sharp from "sharp";
import { existsSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const SRC = "assets-src";
const OUT = "src/images/articles";
const names = [
  "cinema",
  "repair-cafe",
  "marche",
  "appartement-peint",
  "bibliotheque",
  "broderie",
  "bus",
  "cabine",
  "ceramiste-tour",
  "chalet",
  "chalet-detail-1",
  "chalet-detail-2",
  "citronnier",
  "cuisine",
  "decouverte-3",
  "eglises",
  "eglises-vignette",
  "fromagerie",
  "grands-meres",
  "horlogers",
  "leman",
  "neige",
  "peindre",
  "petit-espace",
  "piscines",
  "silos",
  "theatre",
  "vinyle",
];
const widths = [480, 960, 1600];

mkdirSync(OUT, { recursive: true });

for (const name of names) {
  const file = join(SRC, `${name}.png`);
  const real = existsSync(file);
  for (const width of widths) {
    // La version 1600 w n’existe que pour les sources assez grandes
    if (width === 1600 && (!real || (await sharp(file).metadata()).width < width)) continue;
    const input = real
      ? sharp(file)
      : sharp({ create: { width: 960, height: 640, channels: 3, background: "#d8d4cb" } });
    await input
      .resize({ width, withoutEnlargement: real })
      .webp({ quality: 78 })
      .toFile(join(OUT, `${name}-${width}.webp`));
  }
  console.log(real ? "✓" : "· placeholder", name);
}

// Icônes / logo : copie directe des SVG téléchargés
mkdirSync("src/images/icons", { recursive: true });
for (const [from, to] of [
  ["media.svg", "src/images/icons/media.svg"],
  ["shuffle.svg", "src/images/icons/shuffle.svg"],
]) {
  if (existsSync(join(SRC, from))) copyFileSync(join(SRC, from), to);
}

// Images de partage (Open Graph) 1200 × 630, une par article
mkdirSync("src/images/og", { recursive: true });
for (const name of readdirSync("src/images/og").map((file) => file.replace(/\.jpg$/, ""))) {
  const file = join(SRC, `${name}.png`);
  if (existsSync(file)) {
    await sharp(file).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(`src/images/og/${name}.jpg`);
  }
}
