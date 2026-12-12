
(() => {
  const header = `
    <header class="yam-shared-header">
      <a class="yam-shared-brand" href="index.html">YAM<span>·</span></a>

      <nav class="yam-shared-nav" aria-label="Navegación principal">
        <a href="index.html">Inicio</a>
        <a href="formacion.html">Formación en Yogaterapia y Ayurveda</a>
        <a href="taller.html">Taller de Terapias Ancestrales</a>
        <a href="masajes.html">Masajes</a>
        <a href="nosotras.html">Nosotras</a>
      </nav>
    </header>
  `;

  const footer = `
    <footer class="yam-shared-footer">
      <span>YAM · Yogaterapia, Ayurveda y Masajes</span>
      <span>La sabiduría también se comparte.</span>
    </footer>
  `;

  const styles = `
    .yam-shared-header {
      min-height: 82px;
      padding: 18px 5%;
      background: #F3EBDD;
      color: #294638;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
      font-family: 'DM Sans', sans-serif;
      box-sizing: border-box;
    }

    .yam-shared-brand {
      font-family: 'Playfair Display', serif;
      font-size: 36px;
      font-weight: 600;
      letter-spacing: 5px;
      color: #294638;
      text-decoration: none;
      flex-shrink: 0;
    }

    .yam-shared-brand span {
      color: #D97732;
    }

    .yam-shared-nav {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
    }

    .yam-shared-nav a {
      color: #294638;
      font-size: 12px;
      font-weight: 700;
      text-decoration: none;
      transition: color .2s;
    }

    .yam-shared-nav a:hover {
      color: #D97732;
    }

    .yam-shared-footer {
      background: #F3EBDD;
      color: #294638;
      padding: 28px 7%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      font-family: 'DM Sans', sans-serif;
      font-size: 11px;
      letter-spacing: .5px;
      box-sizing: border-box;
    }

    @media (max-width: 1050px) {
      .yam-shared-header {
        flex-direction: column;
        padding: 20px 5%;
      }

      .yam-shared-nav {
        justify-content: center;
        gap: 14px 20px;
      }
    }

    @media (max-width: 600px) {
      .yam-shared-nav {
        gap: 12px 15px;
      }

      .yam-shared-nav a {
        font-size: 11px;
        text-align: center;
      }

      .yam-shared-footer {
        flex-direction: column;
        text-align: center;
      }
    }
  `;

  const styleElement = document.createElement("style");
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);

  const main = document.querySelector("main");

  if (!main) return;

  main.insertAdjacentHTML("beforebegin", header);
  main.insertAdjacentHTML("afterend", footer);
})();
