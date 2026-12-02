// « Explore » : alterne entre les sélections d'articles (2 sélections de démonstration)
export function initExplore() {
  const root = document.querySelector("[data-explore]");
  if (!root) return;

  const button = root.querySelector("[data-explore-switch]");
  const tracks = [...root.querySelectorAll("[data-explore-selection]")];
  const current = root.querySelector("[data-explore-current]");
  const total = root.querySelector("[data-explore-total]");
  const pad = (n) => String(n).padStart(2, "0");
  let index = 0;

  total.textContent = pad(tracks.length);

  button.addEventListener("click", () => {
    index = (index + 1) % tracks.length;
    tracks.forEach((track, i) => {
      track.hidden = i !== index;
      track.scrollLeft = 0;
    });
    current.textContent = pad(index + 1);
  });
}
