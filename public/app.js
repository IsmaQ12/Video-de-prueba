let videos = [];
let etiquetaActiva = "todos";
let textoBusqueda = "";

const contenedor = document.getElementById("contenedor-videos");
const buscador = document.getElementById("buscador");
const botonesTag = document.querySelectorAll(".tag");

function renderizarVideos() {
  if (!contenedor) return;

  const filtrados = videos.filter((v) => {
    const coincideTag = etiquetaActiva === "todos" || (v.tags && v.tags.includes(etiquetaActiva));
    const texto = `${v.titulo} ${(v.tags || []).join(" ")}`.toLowerCase();
    const coincideTexto = texto.includes(textoBusqueda.toLowerCase());
    return coincideTag && coincideTexto;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<p style="color:#aaa;">No se encontraron videos con ese filtro.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados.map((v) => `
    <article class="video-card" data-tags="${(v.tags || []).join(" ")}">
      <a href="video.html?id=${v.id}">
        <div class="thumbnail">
          <img src="${v.miniatura}" alt="${v.titulo}">
          <span class="duracion">${v.duracion}</span>
        </div>
        <div class="info">
          <h3>${v.titulo}</h3>
          <p class="tags-texto">${(v.tags || []).map(t => "#" + t).join(" ")}</p>
        </div>
      </a>
    </article>
  `).join("");
}

async function cargarCatalogo() {
  try {
    const res = await fetch("/api/videos");
    videos = await res.json();
  } catch (err) {
    console.error("Error cargando videos:", err);
    videos = [];
  }
  renderizarVideos();
}

botonesTag.forEach((btn) => {
  btn.addEventListener("click", () => {
    botonesTag.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    etiquetaActiva = btn.dataset.tag;
    renderizarVideos();
  });
});

if (buscador) {
  buscador.addEventListener("input", (e) => {
    textoBusqueda = e.target.value.trim();
    renderizarVideos();
  });
}

cargarCatalogo();
