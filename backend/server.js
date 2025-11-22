const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// CONEXIÓN A MONGODB

const URI = "mongodb://localhost:27017/taller_mvc";

mongoose
  .connect(URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error de conexión a MongoDB:", err));

// MODELO
const empleadoSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  cargo: { type: String, required: true },
  salario: Number,
});

const Empleado = mongoose.model("Empleado", empleadoSchema);

// CONTROLADOR
const EmpleadoController = {
  // Obtener empleados (con o sin filtro)
  getEmpleados: async (req, res) => {
    const { cargo } = req.query;

    try {
      let query = {};
      if (cargo) {
        query = { cargo: { $regex: cargo, $options: "i" } };
      }

      const resultados = await Empleado.find(query);

      if (resultados.length > 0) {
        res.json({ success: true, data: resultados });
      } else {
        res.json({
          success: false,
          message: "No se encontraron empleados con ese cargo.",
        });
      }
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  crearEmpleado: async (req, res) => {
    try {
      const nuevoEmpleado = new Empleado(req.body);
      await nuevoEmpleado.save();
      res.json({
        success: true,
        message: "Empleado guardado",
        data: nuevoEmpleado,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
};

// RUTAS

app.get("/api/empleados", EmpleadoController.getEmpleados);
app.post("/api/empleados", EmpleadoController.crearEmpleado);

// "sembrar" datos iniciales
app.get("/api/seed", async (req, res) => {
  const datosIniciales = [
    { id:"001", nombre: "Juana Pérez", cargo: "Cajero", salario: 1200 },
    { id:"002", nombre: "Ana Campos", cargo: "Gerente", salario: 3500 },
    { id:"003", nombre: "Andres Ruiz", cargo: "Auxiliar Bodega", salario: 1100 },
    { id:"004", nombre: "Luis Mora", cargo: "Cajero", salario: 1200 },
    { id:"005", nombre: "Carlos Diaz", cargo: "Seguridad", salario: 1300 },
  ];
  await Empleado.deleteMany({}); // Borra lo anterior para no duplicar
  await Empleado.insertMany(datosIniciales);
  res.json({ message: "Base de datos poblada con datos de prueba" });
});
// Iniciar Servidor
app.listen(PORT, () => {
  console.log(`Backend con MongoDB corriendo en http://localhost:${PORT}`);
});