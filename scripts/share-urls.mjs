// Après le build : les réseaux sociaux exigent des adresses absolues pour le partage.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const SITE = "https://jacquelin-bayona.at-eikon.ch/design-system/";

for (const file of readdirSync("dist").filter((name) => name.endsWith(".html"))) {
  const path = `dist/${file}`;
  const pageUrl = new URL(file === "index.html" ? "" : file, SITE).href;
  const html = readFileSync(path, "utf8").replace(
    /(<meta property="?og:image"? content=)"?([^" >]+)"?/,
    (_, start, image) => `<meta property="og:url" content="${pageUrl}">${start}"${new URL(image.replace(/^\.?\//, ""), SITE).href}"`,
  );
  writeFileSync(path, html);
}
