const { Router } = require("express");
const router = Router();

let libros = [
  { id: 1, titulo: "El Principito",       autor: "Antoine de Saint-Exupéry", anio: 1943, genero: "Novela" },
  { id: 2, titulo: "Cien años de soledad", autor: "Gabriel García Márquez",  anio: 1967, genero: "Novela" },
  { id: 3, titulo: "1984",                 autor: "George Orwell",            anio: 1949, genero: "Distopía" },
];
let nextId = 4;

// GET  /api/libros         - Listar todos
router.get("/", (req, res) => {
  const { genero } = req.query;
  const resultado = genero
    ? libros.filter(l => l.genero.toLowerCase() === genero.toLowerCase())
    : libros;
  res.json({ total: resultado.length, libros: resultado });
});

// GET  /api/libros/:id     - Obtener uno
router.get("/:id", (req, res) => {
  const libro = libros.find(l => l.id === Number(req.params.id));
  if (!libro) return res.status(404).json({ error: "Libro no encontrado." });
  res.json(libro);
});

// POST /api/libros         - Crear
router.post("/", (req, res) => {
  const { titulo, autor, anio, genero } = req.body;
  if (!titulo || !autor) {
    return res.status(400).json({ error: "titulo y autor son requeridos." });
  }
  const nuevo = { id: nextId++, titulo, autor, anio: anio || null, genero: genero || "Sin categoría" };
  libros.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT  /api/libros/:id     - Actualizar
router.put("/:id", (req, res) => {
  const idx = libros.findIndex(l => l.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Libro no encontrado." });
  libros[idx] = { ...libros[idx], ...req.body, id: libros[idx].id };
  res.json(libros[idx]);
});

// DELETE /api/libros/:id   - Eliminar
router.delete("/:id", (req, res) => {
  const antes = libros.length;
  libros = libros.filter(l => l.id !== Number(req.params.id));
  if (libros.length === antes) return res.status(404).json({ error: "Libro no encontrado." });
  res.json({ mensaje: "Libro eliminado correctamente." });
});

module.exports = router;
