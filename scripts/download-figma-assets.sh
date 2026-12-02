#!/usr/bin/env bash
# Télécharge les images exportées depuis Figma dans assets-src/ (à lancer dans le Terminal du Mac).
# Les liens Figma expirent après 7 jours : si ça échoue (403/404), demande de nouveaux liens.
set -e
cd "$(dirname "$0")/../assets-src"
dl() { echo "→ $2"; curl -fsSL -o "$2" "$1"; }

# nom de fichier = nom utilisé dans le code (src/images/articles/<nom>-480.webp)
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/3c04b.png chalet.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/55911.png piscines.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/a0dca.png peindre.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/3d3bc.png eglises.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/bf302.png eglises-vignette.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/75647.png cuisine.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/cc044.png bus.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/42be8.png bus-vignette.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/62d1c.png theatre.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/8db40.png bibliotheque.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/c7b9c.png fromagerie.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/befdf.png horlogers.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/6546f.png leman.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/dec55.png ceramiste.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/a40e8.png ceramiste-serie.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/1262b.png silos.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/d446c.png broderie.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/f75ae.png cabine.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/ce89d.png neige.png
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/1e70f.png decouverte-3.png
dl https://www.figma.com/api/mcp/asset/30dbc8fd-2569-4607-aba4-30d48723ce8e/a4414.png chalet-detail-1.png
dl https://www.figma.com/api/mcp/asset/30dbc8fd-2569-4607-aba4-30d48723ce8e/01ee1.png chalet-detail-2.png
dl https://www.figma.com/api/mcp/asset/30dbc8fd-2569-4607-aba4-30d48723ce8e/c0dc6.png appartement-peint.png
dl https://www.figma.com/api/mcp/asset/30dbc8fd-2569-4607-aba4-30d48723ce8e/b08e3.png citronnier.png
dl https://www.figma.com/api/mcp/asset/623f7f4c-4767-40dd-b530-8ba4dfa51920/bb2f8.png petit-espace.png

# SVG
dl https://www.figma.com/api/mcp/asset/90e86cd9-d4a0-4277-a27a-b4dc41a4fc88/5f788.svg media.svg
dl https://www.figma.com/api/mcp/asset/623f7f4c-4767-40dd-b530-8ba4dfa51920/489e7.svg shuffle.svg
echo "Terminé. Lance ensuite : npm run images"
