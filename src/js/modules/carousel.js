// Carrousel de la homepage : avance toutes les 5 s, en boucle.
// Pause au survol et au focus clavier ; pas de défilement si l'utilisateur réduit les animations.
export function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const track = root.querySelector("[data-carousel-track]");
  const total = track.children.length;
  let index = 0;

  // Copie de la 1re slide à la fin : la boucle ne revient pas en arrière
  const clone = track.children[0].cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.tabIndex = -1;
  track.append(clone);

  const move = (animate = true) => {
    track.style.transition = animate ? "" : "none";
    track.style.transform = `translateX(-${index * 100}%)`;
    // Seule la slide visible est accessible au clavier
    [...track.children].forEach((slide, i) => {
      slide.inert = i !== index;
    });
  };

  const rewind = () => {
    if (index < total) return;
    index = 0;
    move(false);
    track.getBoundingClientRect(); // applique la position avant de réactiver l'animation
  };

  track.addEventListener("transitionend", (event) => {
    if (event.target === track) rewind();
  });

  move(false);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  setInterval(() => {
    if (document.hidden || root.matches(":hover, :focus-within")) return;
    rewind();
    index += 1;
    move();
  }, 5000);
}
