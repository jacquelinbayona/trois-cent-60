// Page de chargement : compteur 0 → 100 %, puis le panneau vert remonte
// Affichée une seule fois par session (sessionStorage), comme l'attribut is-loading posé dans le <head>.
const MIN_DURATION = 2200; // ms : le compteur ne va jamais plus vite
const COVER_DURATION = 700;
const LEAVE_DURATION = 800;

export function initLoader() {
  const root = document.documentElement;
  const loader = document.querySelector("[data-loader]");
  if (!loader) return;

  const finish = () => {
    loader.remove();
    root.classList.remove("is-loading");
    try {
      sessionStorage.setItem("tc60-loaded", "1");
    } catch (e) {
      // sessionStorage indisponible : le loader réapparaîtra, sans gravité
    }
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!root.classList.contains("is-loading") || reduced) {
    finish();
    return;
  }

  const count = loader.querySelector("[data-loader-count]");
  let pageLoaded = document.readyState === "complete";
  window.addEventListener("load", () => (pageLoaded = true), { once: true });

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const start = performance.now();
  let shown = 0;

  const tick = (now) => {
    const t = Math.min((now - start) / MIN_DURATION, 1);
    // Tant que la page n'est pas chargée, on s'arrête à 90 %
    const target = Math.round(easeOut(t) * 100);
    const value = pageLoaded ? target : Math.min(target, 90);

    if (value !== shown) {
      shown = value;
      count.textContent = String(value);
    }

    if (shown < 100) {
      requestAnimationFrame(tick);
      return;
    }

    // 100 % : le panneau recouvre l'écran, puis le calque remonte
    window.setTimeout(() => {
      loader.classList.add("is-covering");
      window.setTimeout(() => {
        loader.classList.add("is-leaving");
        window.setTimeout(finish, LEAVE_DURATION);
      }, COVER_DURATION);
    }, 250);
  };

  requestAnimationFrame(tick);
}
