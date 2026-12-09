// Galerie « Découvrir » (desktop) : accordéon horizontal.
// Une bande s'ouvre au survol de la souris ou quand elle reçoit le focus (clavier).
export function initGallery() {
  const root = document.querySelector("[data-gallery]");
  if (!root) return;

  const bands = [...root.querySelectorAll("[data-gallery-band]")];

  const open = (target) => {
    bands.forEach((band) => band.classList.toggle("is-active", band === target));
  };

  bands.forEach((band) => {
    band.addEventListener("mouseenter", () => open(band));
    band.addEventListener("focusin", () => open(band));
  });
}
