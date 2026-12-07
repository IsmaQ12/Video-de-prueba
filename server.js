const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const CLAVE_MAESTRA = process.env.ADMIN_KEY || "1234";
const DB_PATH = path.join(__dirname, "videos.json");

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

function leerVideos() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(videosIniciales, null, 2), "utf8");
    return videosIniciales;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return videosIniciales;
  }
}

function guardarVideos(lista) {
  fs.writeFileSync(DB_PATH, JSON.stringify(lista, null, 2), "utf8");
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/videos", (req, res) => {
  res.json(leerVideos());
});

app.post("/api/videos", (req, res) => {
  const { clave, titulo, duracion, tags, miniatura, videoUrl } = req.body;

  if (clave !== CLAVE_MAESTRA) {
    return res.status(401).json({ error: "Clave incorrecta" });
  }
  if (!titulo || !duracion || !miniatura || !videoUrl) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  const listaTags = Array.isArray(tags)
    ? tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
    : String(tags || "")
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

  const nuevo = {
    id: Date.now(),
    titulo: String(titulo).trim(),
    duracion: String(duracion).trim(),
    tags: listaTags,
    miniatura: String(miniatura).trim(),
    videoUrl: String(videoUrl).trim()
  };

  const lista = leerVideos();
  lista.unshift(nuevo);
  guardarVideos(lista);

  res.status(201).json(nuevo);
});

app.delete("/api/videos/:id", (req, res) => {
  const clave = req.headers["x-admin-key"] || req.query.clave;
  if (clave !== CLAVE_MAESTRA) {
    return res.status(401).json({ error: "Clave incorrecta" });
  }

  const id = Number(req.params.id);
  const lista = leerVideos();
  const filtrada = lista.filter((v) => v.id !== id);
  guardarVideos(filtrada);

  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});