
(() => {
  const config = window.YAM_CONFIG || {};

  const whatsappNumber = (config.whatsapp || "").replace(/\D/g, "");
  const instagramValue = (config.instagram || "").trim();

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : "#";

  const instagramUrl = instagramValue
    ? (instagramValue.startsWith("http")
        ? instagramValue
        : `https://instagram.com/${instagramValue.replace(/^@/, "")}`)
    : "#";

  // Configurar todos los enlaces de consulta por WhatsApp
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    if (!link.classList.contains("float-btn")) {
      link.href = whatsappUrl;
      if (whatsappNumber) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    }
  });

  // Configurar enlaces de Instagram existentes
  document.querySelectorAll("[data-instagram]").forEach(link => {
    link.href = instagramUrl;
    if (instagramValue) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  // Evitar botones duplicados
  document.querySelectorAll(".floating, a.float-btn").forEach(element => {
    element.remove();
  });

  // Crear botones flotantes con sus logos
  const floating = document.createElement("div");
  floating.className = "floating";

  floating.innerHTML = `
    <a class="float-btn instagram"
       href="${instagramUrl}"
       aria-label="Instagram"
       title="Instagram"
       ${instagramValue ? 'target="_blank" rel="noopener noreferrer"' : ""}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5"
          fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="12" cy="12" r="4"
          fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="18" cy="6" r="1.2" fill="currentColor"/>
      </svg>
    </a>

    <a class="float-btn whatsapp"
       href="${whatsappUrl}"
       aria-label="WhatsApp"
       title="WhatsApp"
       ${whatsappNumber ? 'target="_blank" rel="noopener noreferrer"' : ""}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor"
          d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.5A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.3 3.5 5.5 4.8.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"/>
      </svg>
    </a>
  `;

  document.body.appendChild(floating);
})();
