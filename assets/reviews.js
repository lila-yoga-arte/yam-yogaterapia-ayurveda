
(() => {
  const SUPABASE_URL = "https://rbbesybloysiqggywsvf.supabase.co";
  const SUPABASE_KEY = "sb_publishable_hGd71ydh3OxFVFTct8eXQg_nHSTW2KU";

  const script = document.currentScript;

  const reviewSection = script?.dataset.reviewSection || "inicio";
  const reviewContainer = script?.dataset.reviewContainer || "yam-reviews";

  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  function addStyles() {
    if (document.getElementById("yam-reviews-styles")) return;

    const style = document.createElement("style");
    style.id = "yam-reviews-styles";

    style.textContent = `
      .yam-reviews {
        padding: 76px 7%;
        background: #F3EBDD;
        color: #294638;
      }

      .yam-reviews[data-review-theme="formation"] {
        color: #315F78;
      }

      .yam-reviews-inner {
        max-width: 1180px;
        margin: 0 auto;
      }

      .yam-reviews-heading {
        max-width: 720px;
        margin: 0 auto 42px;
        text-align: center;
      }

      .yam-reviews-heading h2 {
        margin: 0 0 14px;
        font-family: "Playfair Display", Georgia, serif;
        font-size: clamp(2rem, 4vw, 3rem);
        font-weight: 500;
        color: inherit;
      }

      .yam-reviews-heading p {
        margin: 0;
        line-height: 1.7;
        color: inherit;
      }

      .yam-reviews-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 24px;
        align-items: start;
      }

      .yam-review-card {
        padding: 12px;
        background: #fff;
        border-radius: 14px;
        box-shadow: 0 5px 22px rgba(41, 70, 56, .08);
      }

      .yam-review-card img {
        display: block;
        width: 100%;
        height: auto;
        max-height: 620px;
        object-fit: contain;
        border-radius: 8px;
      }

      .yam-review-caption {
        margin: 12px 4px 4px;
        line-height: 1.6;
        white-space: pre-wrap;
        color: inherit;
      }

      @media (max-width: 600px) {
        .yam-reviews {
          padding: 56px 6%;
        }

        .yam-reviews-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .yam-review-card {
          padding: 7px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createSection() {
    let section = document.getElementById(reviewContainer);

    if (section) return section;

    section = document.createElement("section");
    section.id = reviewContainer;
    section.className = "yam-reviews";
    section.hidden = true;

    const closing = document.querySelector(".closing");
    const main = document.querySelector("main");

    if (closing && closing.parentNode) {
      closing.parentNode.insertBefore(section, closing);
    } else if (main) {
      main.appendChild(section);
    } else {
      document.body.appendChild(section);
    }

    return section;
  }

  async function loadReviews() {
    try {
      const { data, error } = await db
        .from("site_content")
        .select("content_key, content_value")
        .eq("section", reviewSection)
        .in("content_key", [
          "resenas_titulo",
          "resenas_intro",
          "resenas_items"
        ]);

      if (error) throw error;

      const content = {};

      (data || []).forEach(row => {
        content[row.content_key] = row.content_value;
      });

      let reviews = [];

      try {
        reviews = JSON.parse(content.resenas_items || "[]");
      } catch (error) {
        reviews = [];
      }

      if (!Array.isArray(reviews) || reviews.length === 0) return;

      addStyles();

      const section = createSection();
      section.replaceChildren();

      const inner = document.createElement("div");
      inner.className = "yam-reviews-inner";

      const heading = document.createElement("div");
      heading.className = "yam-reviews-heading";

      const title = document.createElement("h2");
      title.textContent =
        content.resenas_titulo || "Lo que compartimos también vuelve";

      const intro = document.createElement("p");
      intro.textContent =
        content.resenas_intro ||
        "Algunas palabras y experiencias de quienes ya compartieron este camino con nosotras.";

      heading.append(title, intro);

      const grid = document.createElement("div");
      grid.className = "yam-reviews-grid";

      reviews.forEach(review => {
        if (!review || !review.image) return;

        const card = document.createElement("article");
        card.className = "yam-review-card";

        const image = document.createElement("img");
        image.src = review.image;
        image.alt = review.text
          ? `Reseña: ${review.text}`
          : "Reseña compartida por una participante";
        image.loading = "lazy";

        card.appendChild(image);

        if (review.text) {
          const caption = document.createElement("p");
          caption.className = "yam-review-caption";
          caption.textContent = review.text;
          card.appendChild(caption);
        }

        grid.appendChild(card);
      });

      if (!grid.children.length) return;

      inner.append(heading, grid);
      section.appendChild(inner);
      section.hidden = false;

    } catch (error) {
      console.error(
        `No se pudieron cargar las reseñas de ${reviewSection}:`,
        error
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadReviews);
  } else {
    loadReviews();
  }
})();
