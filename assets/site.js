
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

  // -----------------------------------------
  // PREGUNTAS FRECUENTES - YAM
  // -----------------------------------------

  const supabaseUrl = "https://rbbesybloysiqggywsvf.supabase.co";
  const supabaseKey = "sb_publishable_hGd71ydh3OxFVFTct8eXQg_nHSTW2KU";

  // Identificar la página para cargar sus propias preguntas
  const pageName = window.location.pathname
    .split("/")
    .filter(Boolean)
    .pop()
    ?.toLowerCase() || "index.html";

  const faqPages = {
    "formacion.html": "formacion",
    "taller.html": "taller",
    "masajes.html": "masajes"
  };

  const faqSection = faqPages[pageName];

  if (!faqSection) return;

  // Estilos de preguntas frecuentes
  if (!document.getElementById("yam-faq-styles")) {
    const style = document.createElement("style");
    style.id = "yam-faq-styles";

    style.textContent = `
      .yam-faq-section {
        padding: 90px 7%;
        background: #F3EBDD;
        color: #315F78;
      }

      .yam-faq-inner {
        max-width: 850px;
        margin: 0 auto;
      }

      .yam-faq-heading {
        text-align: center;
        margin-bottom: 45px;
      }

      .yam-faq-heading .eyebrow {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 2px;
        margin-bottom: 18px;
        color: #D97732;
      }

      .yam-faq-heading h2 {
        font-family: "Playfair Display", serif;
        font-size: clamp(32px, 5vw, 48px);
        font-weight: 500;
        line-height: 1.2;
        margin: 0 0 18px;
        color: #315F78;
      }

      .yam-faq-heading > p:last-child {
        max-width: 650px;
        margin: 0 auto;
        font-size: 15px;
        line-height: 1.8;
        color: #315F78;
      }

      .yam-faq-list {
        border-top: 1px solid rgba(49,95,120,.25);
      }

      .yam-faq-item {
        border-bottom: 1px solid rgba(49,95,120,.25);
      }

      .yam-faq-item summary {
        position: relative;
        cursor: pointer;
        list-style: none;
        padding: 23px 45px 23px 5px;
        font-size: 17px;
        font-weight: 600;
        line-height: 1.5;
        color: #315F78;
      }

      .yam-faq-item summary::-webkit-details-marker {
        display: none;
      }

      .yam-faq-item summary::after {
        content: "+";
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
        color: #D97732;
        font-size: 26px;
        font-weight: 400;
      }

      .yam-faq-item[open] summary::after {
        content: "−";
      }

      .yam-faq-answer {
        padding: 0 35px 24px 5px;
        font-size: 15px;
        line-height: 1.85;
        color: #315F78;
        white-space: pre-line;
      }

      @media (max-width: 600px) {
        .yam-faq-section {
          padding: 65px 7%;
        }

        .yam-faq-heading {
          margin-bottom: 30px;
        }

        .yam-faq-item summary {
          font-size: 16px;
          padding: 20px 38px 20px 3px;
        }

        .yam-faq-answer {
          font-size: 14px;
          padding-right: 10px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // Evitar insertar dos veces la sección
  if (document.querySelector(".yam-faq-section")) return;

  // Crear el contenedor
  const faqContainer = document.createElement("section");
  faqContainer.className = "yam-faq-section";
  faqContainer.setAttribute("aria-label", "Preguntas frecuentes");

  // Ubicarlo antes del cierre de la página
  const closingSection = document.querySelector(".formation-closing, .closing");

  if (closingSection) {
    closingSection.before(faqContainer);
  } else {
    const main = document.querySelector("main");
    if (main) main.appendChild(faqContainer);
  }

  // Escapar texto para evitar insertar HTML desde la base de datos
  const escapeHTML = value => {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  };

  // Consultar las preguntas guardadas en Supabase
  async function loadFAQs() {
    try {
      const url = new URL(`${supabaseUrl}/rest/v1/site_content`);

      url.searchParams.set("select", "content_key,content_value");
      url.searchParams.set("section", `eq.${faqSection}`);
      url.searchParams.set(
        "content_key",
        "in.(preguntas_titulo,preguntas_intro,preguntas_items)"
      );

      const response = await fetch(url, {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`
        }
      });

      if (!response.ok) {
        throw new Error("No se pudieron cargar las preguntas frecuentes.");
      }

      const rows = await response.json();

      const content = {};

      rows.forEach(row => {
        content[row.content_key] = row.content_value;
      });

      let questions = [];

      try {
        questions = JSON.parse(content.preguntas_items || "[]");
      } catch (error) {
        console.error("Error al interpretar las preguntas frecuentes:", error);
      }

      if (!Array.isArray(questions) || questions.length === 0) {
        faqContainer.remove();
        return;
      }

      const title = content.preguntas_titulo || "Preguntas frecuentes";
      const intro = content.preguntas_intro || "";

      faqContainer.innerHTML = `
        <div class="yam-faq-inner">
          <div class="yam-faq-heading">
            <p class="eyebrow">YAM · INFORMACIÓN</p>
            <h2>${escapeHTML(title)}</h2>
            ${intro ? `<p>${escapeHTML(intro)}</p>` : ""}
          </div>

          <div class="yam-faq-list">
            ${questions.map(item => {
              const question = item.pregunta || "";
              const answer = item.respuesta || "";

              if (!question.trim() || !answer.trim()) return "";

              return `
                <details class="yam-faq-item">
                  <summary>${escapeHTML(question)}</summary>
                  <div class="yam-faq-answer">${escapeHTML(answer)}</div>
                </details>
              `;
            }).join("")}
          </div>
        </div>
      `;

    } catch (error) {
      console.error("YAM - Preguntas frecuentes:", error);
      faqContainer.remove();
    }
  }

  loadFAQs();
})();
