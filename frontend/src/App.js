import React, { useState } from "react";

function App() {
  // --- ESTADOS ---
  const [cargo, setCargo] = useState("");
  const [resultados, setResultados] = useState([]);
  const [mensaje, setMensaje] = useState("");

  // --- FUNCIONES ---
  const buscarEmpleados = async (e) => {
    e.preventDefault();
    setMensaje("Buscando...");
    setResultados([]);

    try {
      // Llamada al backend
      const response = await fetch(
        `http://localhost:5000/api/empleados?cargo=${cargo}`
      );
      const data = await response.json();

      if (data.success) {
        setResultados(data.data);
        setMensaje(`Se encontraron ${data.data.length} empleados.`);
      } else {
        setMensaje(data.message);
      }
    } catch (error) {
      console.error("Falla de implementación:", error);
      setMensaje("Error de conexión con el servidor.");
    }
  };

  // --- RENDERIZADO ---
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "auto",
        backgroundColor: "#f2f2f2",
      }}
    >
      <h1>Sistema Consulta de Empleados</h1>

      <div
        style={{
          marginBottom: "20px",
          border: "1px solid #ccc",
          padding: "20px",
        }}
      >
        <form onSubmit={buscarEmpleados}>
          <label>
            <strong>Buscar por Cargo: </strong>
          </label>
          <input
            type="text"
            placeholder="Ej: Cajero, Gerente..."
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            style={{ padding: "10px", marginRight: "10px" }}
          />
          <button
            type="submit"
            style={{
              padding: "5px 15px",
              cursor: "pointer",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
            }}
          >
            Consultar
          </button>
        </form>
      </div>

      {/* Sección de Resultados */}
      <div>
        <h3>Resultados:</h3>
        <p style={{ color: "#28a745" }}>{mensaje}</p>

        {resultados.length > 0 && (
          <table
            border="1"
            cellPadding="10"
            style={{ borderCollapse: "collapse", width: "100%" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2" }}>
                <th>ID</th>
                <th>Nombre</th>
                <th>Cargo</th>
                <th>Salario</th>
              </tr>
            </thead>
            <tbody>
              {resultados.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.nombre}</td>
                  <td>{emp.cargo}</td>
                  <td>${emp.salario}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;