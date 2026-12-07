const videosIniciales = [
  {
    id: 1,
    titulo: "Título del primer video de prueba",
    duracion: "12:45",
    tags: ["tutoriales", "guia"],
    miniatura: "https://via.placeholder.com/320x180/222/fff?text=Video+1",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    id: 2,
    titulo: "Análisis rápido de ejemplo",
    duracion: "08:15",
    tags: ["analisis"],
    miniatura: "https://via.placeholder.com/320x180/333/fff?text=Video+2",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
  },
  {
    id: 3,
    titulo: "Vlog de prueba en la ciudad",
    duracion: "15:20",
    tags: ["vlogs", "tutoriales"],
    miniatura: "https://via.placeholder.com/320x180/444/fff?text=Video+3",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
  }
];

let videos = JSON.parse(localStorage.getItem("misVideos")) || videosIniciales;
let etiquetaActiva = "todos";
let textoBusqueda = "";

const contenedor = document.getElementById("contenedor-videos");
const buscador = document.getElementById("buscador");
const botonesTag = document.querySelectorAll(".tag");

function renderizarVideos() {
  if (!contenedor) return;

  const filtrados = videos.filter((v) => {
    const coincideTag = etiquetaActiva === "todos" || v.tags.includes(etiquetaActiva);
    const texto = `${v.titulo} ${v.tags.join(" ")}`.toLowerCase();
    const coincideTexto = texto.includes(textoBusqueda.toLowerCase());
    return coincideTag && coincideTexto;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<p style="color:#aaa;">No se encontraron videos con ese filtro.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados.map((v) => `
    <article class="video-card" data-tags="${v.tags.join(" ")}">
      <a href="video.html?id=${v.id}">
        <div class="thumbnail">
          <img src="${v.miniatura}" alt="${v.titulo}">
          <span class="duracion">${v.duracion}</span>
        </div>
        <div class="info">
          <h3>${v.titulo}</h3>
          <p class="tags-texto">${v.tags.map(t => "#" + t).join(" ")}</p>
        </div>
      </a>
    </article>
  `).join("");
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

renderizarVideos();