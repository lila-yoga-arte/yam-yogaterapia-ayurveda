(() => {
  const SUPABASE_URL = "https://rbbesybloysiqggywsvf.supabase.co";
  const SUPABASE_KEY = "sb_publishable_hGd71ydh3OxFVFTct8eXQg_nHSTW2KU";
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  let reviews = [];
  let titleInput;
  let introInput;
  let listContainer;
  let status;
  let uploadInput;
  let captionInput;

  const styles = `
    .yam-reviews-admin {
      margin-top: 28px;
      padding: 24px;
      border: 1px solid #dce5dc;
      border-radius: 16px;
      background: #f8faf6;
    }

    .yam-reviews-admin h3 {
      margin: 0 0 8px;
      color: #294638;
      font-family: "Playfair Display", Georgia, serif;
      font-size: 1.5rem;
      font-weight: 500;
    }

    .yam-reviews-admin > p {
      color: #647568;
      line-height: 1.6;
    }

    .yam-reviews-admin label {
      display: block;
      margin: 16px 0 6px;
      color: #294638;
      font-weight: 600;
    }

    .yam-reviews-admin input[type="text"],
    .yam-reviews-admin textarea {
      box-sizing: border-box;
      width: 100%;
      padding: 11px 12px;
      border: 1px solid #cbd8cb;
      border-radius: 8px;
      background: #fff;
      color: #294638;
      font: inherit;
    }

    .yam-reviews-admin textarea {
      min-height: 76px;
      resize: vertical;
    }

    .yam-reviews-admin input[type="file"] {
      display: block;
      max-width: 100%;
      margin: 10px 0;
      color: #294638;
    }

    .yam-reviews-admin button {
      padding: 10px 16px;
      border: 0;
      border-radius: 8px;
      background: #426B55;
      color: #fff;
      font: inherit;
      cursor: pointer;
    }

    .yam-reviews-admin button:disabled {
      opacity: .55;
      cursor: wait;
    }

    .yam-reviews-admin .yam-review-save {
      margin-top: 18px;
      background: #D97732;
    }

    .yam-reviews-admin .yam-review-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 16px;
      margin-top: 22px;
    }

    .yam-reviews-admin .yam-review-item {
      min-width: 0;
      padding: 12px;
      border: 1px solid #dce5dc;
      border-radius: 12px;
      background: #fff;
    }

    .yam-reviews-admin .yam-review-item img {
      display: block;
      width: 100%;
      max-height: 260px;
      object-fit: contain;
      border-radius: 7px;
      background: #f3f3f0;
    }

    .yam-reviews-admin .yam-review-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-top: 10px;
    }

    .yam-reviews-admin .yam-review-actions button {
      padding: 7px 10px;
      font-size: .9rem;
    }

    .yam-reviews-admin .yam-review-actions .delete {
      background: #a94e43;
    }

    .yam-reviews-admin .yam-review-status {
      min-height: 22px;
      margin-top: 12px;
      color: #426B55;
      font-size: .95rem;
    }

    .yam-reviews-admin .yam-review-help {
      margin-top: 8px;
      color: #718075;
      font-size: .9rem;
    }
  `;

  function addStyles() {
    if (document.getElementById("yam-reviews-admin-styles")) return;
    const style = document.createElement("style");
    style.id = "yam-reviews-admin-styles";
    style.textContent = styles;
    document.head.appendChild(style);
  }

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  async function saveRows(rows) {
    const { error } = await db
      .from("site_content")
      .upsert(rows, { onConflict: "section,content_key" });

    if (error) throw error;
  }

  async function saveAll() {
    status.textContent = "Guardando...";
    try {
      await saveRows([
        {
          section: "inicio",
          content_key: "resenas_titulo",
          content_value: titleInput.value.trim()
        },
        {
          section: "inicio",
          content_key: "resenas_intro",
          content_value: introInput.value.trim()
        },
        {
          section: "inicio",
          content_key: "resenas_items",
          content_value: JSON.stringify(reviews)
        }
      ]);
      status.textContent = "¡Listo! Los cambios quedaron guardados. 💚";
    } catch (error) {
      console.error(error);
      status.textContent = "No se pudo guardar. Revisá la conexión e intentá nuevamente.";
    }
  }

  function renderReviews() {
    listContainer.replaceChildren();

    if (!reviews.length) {
      listContainer.appendChild(
        make("p", "", "Todavía no agregaste reseñas. Cuando subas la primera, aparecerá acá.")
      );
      return;
    }

    reviews.forEach((review, index) => {
      const card = make("div", "yam-review-item");

      const image = make("img");
      image.src = review.image;
      image.alt = "Vista previa de la reseña";
      image.loading = "lazy";
      card.appendChild(image);

      const label = make("label", "", "Texto opcional");
      const text = make("textarea");
      text.value = review.text || "";
      text.placeholder = "Podés agregar un comentario o dejarlo vacío...";
      text.addEventListener("input", () => {
        reviews[index].text = text.value;
      });
      card.append(label, text);

      const actions = make("div", "yam-review-actions");

      const up = make("button", "", "↑ Subir");
      up.type = "button";
      up.disabled = index === 0;
      up.addEventListener("click", () => {
        [reviews[index - 1], reviews[index]] = [reviews[index], reviews[index - 1]];
        renderReviews();
      });

      const down = make("button", "", "↓ Bajar");
      down.type = "button";
      down.disabled = index === reviews.length - 1;
      down.addEventListener("click", () => {
        [reviews[index + 1], reviews[index]] = [reviews[index], reviews[index + 1]];
        renderReviews();
      });

      const remove = make("button", "delete", "Eliminar");
      remove.type = "button";
      remove.addEventListener("click", () => {
        reviews.splice(index, 1);
        renderReviews();
      });

      actions.append(up, down, remove);
      card.appendChild(actions);
      listContainer.appendChild(card);
    });
  }

  async function loadReviewsAdmin() {
    const homeEditor = document.getElementById("homeEditor");
    if (!homeEditor) return;

    addStyles();

    let panel = document.getElementById("yam-reviews-admin");
    if (panel) panel.remove();

    panel = make("section", "yam-reviews-admin");
    panel.id = "yam-reviews-admin";

    panel.appendChild(make("h3", "", "Reseñas y experiencias"));
    panel.appendChild(make("p", "", "Acá podés subir capturas de mensajes o imágenes que quieras compartir en la página de Inicio. También podés agregarles un texto, cambiar el orden o quitarlas."));

    const titleLabel = make("label", "", "Título de la sección");
    titleInput = make("input");
    titleInput.type = "text";
    titleInput.placeholder = "Lo que compartimos también vuelve";

    const introLabel = make("label", "", "Texto de presentación");
    introInput = make("textarea");
    introInput.placeholder = "Algunas palabras y experiencias de quienes ya compartieron este camino con nosotras.";

    panel.append(titleLabel, titleInput, introLabel, introInput);

    panel.appendChild(make("label", "", "Agregar una reseña"));

    captionInput = make("textarea");
    captionInput.placeholder = "Texto opcional para acompañar la imagen...";

    uploadInput = make("input");
    uploadInput.type = "file";
    uploadInput.accept = "image/jpeg,image/png,image/webp";

    const help = make("p", "yam-review-help", "Formatos: JPG, PNG o WebP. Tamaño máximo: 10 MB por imagen.");

    const addButton = make("button", "", "Subir imagen");
    addButton.type = "button";
    addButton.addEventListener("click", uploadReview);

    panel.append(captionInput, uploadInput, help, addButton);

    listContainer = make("div", "yam-review-list");
    panel.appendChild(listContainer);

    const saveButton = make("button", "yam-review-save", "Guardar cambios");
    saveButton.type = "button";
    saveButton.addEventListener("click", saveAll);
    panel.appendChild(saveButton);

    status = make("p", "yam-review-status");
    status.setAttribute("role", "status");
    panel.appendChild(status);

    homeEditor.appendChild(panel);

    try {
      const { data, error } = await db
        .from("site_content")
        .select("content_key, content_value")
        .eq("section", "inicio")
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

      titleInput.value = content.resenas_titulo || "Lo que compartimos también vuelve";
      introInput.value = content.resenas_intro ||
        "Algunas palabras y experiencias de quienes ya compartieron este camino con nosotras.";

      try {
        reviews = JSON.parse(content.resenas_items || "[]");
      } catch (error) {
        reviews = [];
      }

      if (!Array.isArray(reviews)) reviews = [];
      renderReviews();
    } catch (error) {
      console.error(error);
      status.textContent = "No se pudieron cargar las reseñas.";
    }
  }

  async function uploadReview() {
    const file = uploadInput.files && uploadInput.files[0];
    if (!file) {
      status.textContent = "Primero elegí una imagen.";
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      status.textContent = "Elegí una imagen JPG, PNG o WebP.";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      status.textContent = "La imagen supera los 10 MB permitidos.";
      return;
    }

    const button = panelButton();
    button.disabled = true;
    status.textContent = "Subiendo imagen...";

    try {
      const extension = file.type === "image/png"
        ? "png"
        : file.type === "image/webp" ? "webp" : "jpg";

      const filePath = `inicio/resenas/resena-${Date.now()}.${extension}`;

      const { error: uploadError } = await db.storage
        .from("yam-images")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type
        });

      if (uploadError) throw uploadError;

      const { data } = db.storage
        .from("yam-images")
        .getPublicUrl(filePath);

      reviews.push({
        id: String(Date.now()),
        image: data.publicUrl,
        text: captionInput.value.trim()
      });

      await saveRows([{
        section: "inicio",
        content_key: "resenas_items",
        content_value: JSON.stringify(reviews)
      }]);

      uploadInput.value = "";
      captionInput.value = "";
      renderReviews();
      status.textContent = "¡Reseña subida y publicada! 💚";
    } catch (error) {
      console.error(error);
      status.textContent = "No se pudo subir la imagen. Revisá el archivo e intentá nuevamente.";
    } finally {
      button.disabled = false;
    }
  }

  function panelButton() {
    return document.querySelector("#yam-reviews-admin button");
  }

  const originalShowAdmin = window.showAdmin;

  if (typeof originalShowAdmin === "function") {
    window.showAdmin = function (isLoggedIn) {
      const result = originalShowAdmin.apply(this, arguments);
      if (isLoggedIn) {
        setTimeout(loadReviewsAdmin, 0);
      }
      return result;
    };
  }

  // Por si el administrador ya está abierto cuando se carga este archivo.
  if (document.getElementById("homeEditor")) {
    setTimeout(loadReviewsAdmin, 0);
  }
})();
