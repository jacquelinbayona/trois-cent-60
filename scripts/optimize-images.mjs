// Convertit assets-src/*.png en WebP (480 w et 960 w) dans src/images/articles/.
// Si une image source manque, un placeholder neutre est généré pour que le build fonctionne.
import sharp from "sharp";
import { existsSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const SRC = "assets-src";
const OUT = "src/images/articles";
const names = [
  "chalet", "piscines", "peindre", "eglises", "eglises-vignette", "cuisine", "bus",
  "bus-vignette", "theatre", "bibliotheque", "fromagerie", "horlogers", "leman",
  "ceramiste-tour", "ceramiste-serie", "silos", "broderie", "cabine", "neige", "decouverte-3",
  "chalet-detail-1", "chalet-detail-2", "appartement-peint", "citronnier", "petit-espace",
  "vinyle", "grands-meres",
];
const widths = [480, 960];

mkdirSync(OUT, { recursive: true });

for (const name of names) {
  const file = join(SRC, `${name}.png`);
  const real = existsSync(file);
  for (const width of widths) {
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

// Image de partage (Open Graph) 1200 × 630
const og = join(SRC, "chalet.png");
if (existsSync(og)) {
  await sharp(og).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile("src/images/og-cover.jpg");
}
