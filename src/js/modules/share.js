// Partage de l'article : copier le lien, e-mail, WhatsApp
export function initShare() {
  const root = document.querySelector("[data-share]");
  if (!root) return;

  const copy = root.querySelector("[data-share-copy]");
  const mail = root.querySelector("[data-share-mail]");
  const whatsapp = root.querySelector("[data-share-whatsapp]");
  const status = root.querySelector("[data-share-status]");

  const url = window.location.href;
  const title = document.title;

  mail.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n${url}`)}`;
  whatsapp.href = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;

  const label = copy.textContent;
  const announce = (message) => {
    copy.textContent = message;
    status.textContent = message;
    window.setTimeout(() => {
      copy.textContent = label;
      status.textContent = "";
    }, 2000);
  };

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url);
      announce("Lien copié");
    } catch {
      // Repli si l'API clipboard est indisponible (http, navigateur ancien)
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      announce(ok ? "Lien copié" : "Copie impossible");
    }
  });
}
