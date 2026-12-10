
(() => {
  const config = window.YAM_CONFIG || {};

  const whatsapp = document.querySelector("[data-whatsapp]");
  const instagram = document.querySelector("[data-instagram]");

  if (whatsapp && config.whatsapp) {
    const number = config.whatsapp.replace(/\D/g, "");
    whatsapp.href = `https://wa.me/${number}`;
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
  }

  if (instagram && config.instagram) {
    const handleOrUrl = config.instagram.trim();

    instagram.href = handleOrUrl.startsWith("http")
      ? handleOrUrl
      : `https://instagram.com/${handleOrUrl.replace(/^@/, "")}`;

    instagram.target = "_blank";
    instagram.rel = "noopener noreferrer";
  }
})();
