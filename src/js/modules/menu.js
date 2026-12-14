// Menu plein écran : ouverture/fermeture, Échap, accessibilité (aria + inert)
export function initMenu() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!header || !toggle || !menu) return;

  // Page courante : on compare les chemins (index.html = « / »)
  const clean = (path) => path.replace(/index\.html$/, "");
  menu.querySelectorAll("a").forEach((link) => {
    const sameFile = clean(link.pathname) === clean(window.location.pathname);
    if (sameFile && !link.hash && link.getAttribute("href") !== "#") {
      link.setAttribute("aria-current", "page");
    }
  });

  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("is-locked", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    menu.inert = !open;
    document.querySelectorAll("main, .footer, .skip-link").forEach((el) => {
      el.inert = open;
    });
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}
