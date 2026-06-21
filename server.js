const express = require("express");
const librosRouter = require("./routes/libros");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "API de Libros",
    version: "1.0.0",
    endpoints: {
      "GET    /api/libros":          "Listar todos los libros (query: ?genero=X)",
      "GET    /api/libros/:id":      "Obtener un libro",
      "POST   /api/libros":          "Crear libro  { titulo, autor, anio, genero }",
      "PUT    /api/libros/:id":      "Actualizar libro",
      "DELETE /api/libros/:id":      "Eliminar libro",
    },
  });
});

app.use("/api/libros", librosRouter);

app.use((req, res) => res.status(404).json({ error: "Ruta no encontrada." }));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
