import { useState, useEffect } from "react";

const TAREAS_INICIALES = [
  {
    id: 1,
    nombre: "Entregar proyecto de móviles",
    descripcion: "Subir el PDF con wireframe y el enlace de GitHub a la plataforma.",
    tipo: "Trabajo",
    completada: false,
  },
  {
    id: 2,
    nombre: "Revisar inventario semanal",
    descripcion: "Verificar productos disponibles y cotizaciones pendientes.",
    tipo: "Negocios",
    completada: false,
  },
  {
    id: 3,
    nombre: "Organizar escritorio",
    descripcion: "Limpiar el área de estudio y ordenar cables.",
    tipo: "Casa",
    completada: true,
  },
];

export default function App() {
  const [vista, setVista] = useState("inicio"); // inicio | agregar | lista | detalles
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem("todo_app_23002553");
    return guardadas ? JSON.parse(guardadas) : TAREAS_INICIALES;
  });
  const [tareaSeleccionada, setTareaSeleccionada] = useState(null);

  // Campos del formulario
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tipo, setTipo] = useState("Trabajo");
  const [errorForm, setErrorForm] = useState("");

  useEffect(() => {
    localStorage.setItem("todo_app_23002553", JSON.stringify(tareas));
  }, [tareas]);

  const pendientes = tareas.filter((t) => !t.completada);
  const completadas = tareas.filter((t) => t.completada);

  const agregarTarea = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !descripcion.trim()) {
      setErrorForm("Por favor completa el nombre y la descripción.");
      return;
    }

    const nueva = {
      id: Date.now(),
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      tipo,
      completada: false,
    };

    setTareas([nueva, ...tareas]);
    setNombre("");
    setDescripcion("");
    setTipo("Trabajo");
    setErrorForm("");
    setVista("lista");
  };

  const toggleCompletada = (id) => {
    const actualizadas = tareas.map((t) =>
      t.id === id ? { ...t, completada: !t.completada } : t
    );
    setTareas(actualizadas);
    if (tareaSeleccionada && tareaSeleccionada.id === id) {
      setTareaSeleccionada({
        ...tareaSeleccionada,
        completada: !tareaSeleccionada.completada,
      });
    }
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
    if (tareaSeleccionada && tareaSeleccionada.id === id) {
      setTareaSeleccionada(null);
      setVista("lista");
    }
  };

  const abrirDetalles = (tarea) => {
    setTareaSeleccionada(tarea);
    setVista("detalles");
  };

  const colorTipo = (t) => {
    if (t === "Trabajo") return "#2563eb";
    if (t === "Casa") return "#16a34a";
    return "#d97706"; // Negocios
  };

  return (
    <div style={estilos.fondo}>
      <div style={estilos.telefono}>
        {/* Barra superior */}
        <header style={estilos.header}>
          <h1 style={estilos.tituloApp}>To-Do List App</h1>
          <span style={estilos.subtituloApp}>Jose Alejandro Rodriguez • 23002553</span>
        </header>

        {/* Contenido dinámico */}
        <main style={estilos.contenido}>
          {/* 1. PANTALLA DE INICIO */}
          {vista === "inicio" && (
            <div>
              <h2 style={estilos.tituloVista}>Resumen de Tareas</h2>
              <p style={estilos.textoSecundario}>
                Gestiona tus pendientes diarios por categoría.
              </p>

              <div style={estilos.gridResumen}>
                <div style={{ ...estilos.cardResumen, borderTop: "4px solid #f59e0b" }}>
                  <span style={estilos.numeroResumen}>{pendientes.length}</span>
                  <span style={estilos.labelResumen}>Pendientes</span>
                </div>
                <div style={{ ...estilos.cardResumen, borderTop: "4px solid #10b981" }}>
                  <span style={estilos.numeroResumen}>{completadas.length}</span>
                  <span style={estilos.labelResumen}>Completadas</span>
                </div>
              </div>

              <div style={estilos.cajaInfo}>
                <strong>Total registradas:</strong> {tareas.length} tareas
              </div>

              <button
                style={estilos.btnPrimario}
                onClick={() => setVista("agregar")}
              >
                + Agregar Nueva Tarea
              </button>

              <button
                style={estilos.btnSecundario}
                onClick={() => setVista("lista")}
              >
                Ver Lista de Pendientes ({pendientes.length})
              </button>
            </div>
          )}

          {/* 2. PANTALLA DE AGREGAR TAREAS */}
          {vista === "agregar" && (
            <div>
              <h2 style={estilos.tituloVista}>Agregar Tarea</h2>
              <form onSubmit={agregarTarea}>
                <label style={estilos.label}>Nombre de la tarea</label>
                <input
                  type="text"
                  placeholder="Ej. Preparar presentación"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  style={estilos.input}
                />

                <label style={estilos.label}>Descripción</label>
                <textarea
                  rows="3"
                  placeholder="Describe brevemente qué debes hacer..."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  style={estilos.input}
                />

                <label style={estilos.label}>Tipo de tarea</label>
                <select
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                  style={estilos.input}
                >
                  <option value="Trabajo">Trabajo</option>
                  <option value="Casa">Casa</option>
                  <option value="Negocios">Negocios</option>
                </select>

                {errorForm && <p style={estilos.error}>{errorForm}</p>}

                <button type="submit" style={estilos.btnPrimario}>
                  Guardar Tarea
                </button>
                <button
                  type="button"
                  style={estilos.btnSecundario}
                  onClick={() => {
                    setErrorForm("");
                    setVista("inicio");
                  }}
                >
                  Cancelar
                </button>
              </form>
            </div>
          )}

          {/* 3. PANTALLA DE LISTA DE TAREAS */}
          {vista === "lista" && (
            <div>
              <div style={estilos.filaEncabezado}>
                <h2 style={estilos.tituloVista}>Tareas Pendientes</h2>
                <button
                  style={estilos.btnMini}
                  onClick={() => setVista("agregar")}
                >
                  + Nueva
                </button>
              </div>

              {pendientes.length === 0 ? (
                <p style={estilos.vacio}>No tienes tareas pendientes.</p>
              ) : (
                pendientes.map((tarea) => (
                  <div key={tarea.id} style={estilos.cardTarea}>
                    <div
                      style={estilos.infoClick}
                      onClick={() => abrirDetalles(tarea)}
                      title="Haz clic para ver detalles"
                    >
                      <div style={estilos.filaSuperiorCard}>
                        <strong style={estilos.nombreTarea}>{tarea.nombre}</strong>
                        <span
                          style={{
                            ...estilos.badge,
                            backgroundColor: colorTipo(tarea.tipo),
                          }}
                        >
                          {tarea.tipo}
                        </span>
                      </div>
                      <p style={estilos.descCorta}>{tarea.descripcion}</p>
                      <small style={estilos.hintDetalle}>Tocar para ver detalles →</small>
                    </div>

                    <div style={estilos.accionesCard}>
                      <button
                        style={estilos.btnCompletar}
                        onClick={() => toggleCompletada(tarea.id)}
                      >
                        ✓ Completar
                      </button>
                      <button
                        style={estilos.btnEliminar}
                        onClick={() => eliminarTarea(tarea.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))
              )}

              {completadas.length > 0 && (
                <div style={{ marginTop: "18px" }}>
                  <h3 style={estilos.subtituloSeccion}>
                    Completadas ({completadas.length})
                  </h3>
                  {completadas.map((tarea) => (
                    <div
                      key={tarea.id}
                      style={{ ...estilos.cardTarea, opacity: 0.75 }}
                    >
                      <div
                        style={estilos.infoClick}
                        onClick={() => abrirDetalles(tarea)}
                      >
                        <strong
                          style={{
                            ...estilos.nombreTarea,
                            textDecoration: "line-through",
                          }}
                        >
                          {tarea.nombre}
                        </strong>
                        <small style={estilos.hintDetalle}>
                          Tipo: {tarea.tipo} • Tocar para detalles
                        </small>
                      </div>
                      <button
                        style={estilos.btnEliminar}
                        onClick={() => eliminarTarea(tarea.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. PANTALLA DE DETALLES DE TAREA */}
          {vista === "detalles" && tareaSeleccionada && (
            <div>
              <button
                style={estilos.btnVolver}
                onClick={() => setVista("lista")}
              >
                ← Volver a la lista
              </button>

              <h2 style={estilos.tituloVista}>Detalles de la Tarea</h2>

              <div style={estilos.cardDetalle}>
                <div style={estilos.campoDetalle}>
                  <span style={estilos.etiquetaDetalle}>Nombre / Título:</span>
                  <p style={estilos.valorDetalle}>{tareaSeleccionada.nombre}</p>
                </div>

                <div style={estilos.campoDetalle}>
                  <span style={estilos.etiquetaDetalle}>Descripción:</span>
                  <p style={estilos.valorDetalle}>{tareaSeleccionada.descripcion}</p>
                </div>

                <div style={estilos.campoDetalle}>
                  <span style={estilos.etiquetaDetalle}>Tipo:</span>
                  <span
                    style={{
                      ...estilos.badge,
                      backgroundColor: colorTipo(tareaSeleccionada.tipo),
                    }}
                  >
                    {tareaSeleccionada.tipo}
                  </span>
                </div>

                <div style={estilos.campoDetalle}>
                  <span style={estilos.etiquetaDetalle}>Estado:</span>
                  <p style={estilos.valorDetalle}>
                    {tareaSeleccionada.completada ? "✅ Completada" : "⏳ Pendiente"}
                  </p>
                </div>
              </div>

              <button
                style={estilos.btnPrimario}
                onClick={() => toggleCompletada(tareaSeleccionada.id)}
              >
                {tareaSeleccionada.completada
                  ? "Marcar como Pendiente"
                  : "Marcar como Completada"}
              </button>

              <button
                style={estilos.btnEliminarAncho}
                onClick={() => eliminarTarea(tareaSeleccionada.id)}
              >
                Eliminar Tarea
              </button>
            </div>
          )}
        </main>

        {/* Navegación inferior tipo app móvil */}
        <nav style={estilos.nav}>
          <button
            style={vista === "inicio" ? estilos.navBtnActivo : estilos.navBtn}
            onClick={() => setVista("inicio")}
          >
            Inicio
          </button>
          <button
            style={vista === "lista" || vista === "detalles" ? estilos.navBtnActivo : estilos.navBtn}
            onClick={() => setVista("lista")}
          >
            Lista ({pendientes.length})
          </button>
          <button
            style={vista === "agregar" ? estilos.navBtnActivo : estilos.navBtn}
            onClick={() => setVista("agregar")}
          >
            + Agregar
          </button>
        </nav>
      </div>
    </div>
  );
}

const estilos = {
  fondo: {
    minHeight: "100vh",
    backgroundColor: "#e5e7eb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "16px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  telefono: {
    width: "100%",
    maxWidth: "390px",
    minHeight: "680px",
    backgroundColor: "#f9fafb",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    border: "1px solid #d1d5db",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  header: {
    backgroundColor: "#1e293b",
    color: "#ffffff",
    padding: "16px",
    textAlign: "center",
  },
  tituloApp: {
    margin: 0,
    fontSize: "19px",
    fontWeight: "700",
  },
  subtituloApp: {
    fontSize: "12px",
    color: "#cbd5e1",
  },
  contenido: {
    flex: 1,
    padding: "16px",
    overflowY: "auto",
  },
  tituloVista: {
    margin: "0 0 8px 0",
    fontSize: "18px",
    color: "#111827",
  },
  textoSecundario: {
    margin: "0 0 16px 0",
    fontSize: "14px",
    color: "#4b5563",
  },
  gridResumen: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "14px",
  },
  cardResumen: {
    backgroundColor: "#ffffff",
    padding: "16px",
    borderRadius: "10px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  numeroResumen: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#111827",
  },
  labelResumen: {
    fontSize: "13px",
    color: "#6b7280",
    marginTop: "4px",
  },
  cajaInfo: {
    backgroundColor: "#eff6ff",
    color: "#1e40af",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "16px",
    textAlign: "center",
  },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "4px",
    marginTop: "10px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    backgroundColor: "#ffffff",
  },
  error: {
    color: "#dc2626",
    fontSize: "13px",
    marginTop: "8px",
  },
  btnPrimario: {
    width: "100%",
    padding: "11px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "12px",
  },
  btnSecundario: {
    width: "100%",
    padding: "11px",
    backgroundColor: "#ffffff",
    color: "#1f2937",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "8px",
  },
  filaEncabezado: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  btnMini: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    fontSize: "13px",
    cursor: "pointer",
  },
  cardTarea: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "12px",
    marginBottom: "10px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  infoClick: {
    cursor: "pointer",
  },
  filaSuperiorCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "8px",
  },
  nombreTarea: {
    fontSize: "15px",
    color: "#111827",
  },
  badge: {
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "600",
    padding: "3px 8px",
    borderRadius: "999px",
    whiteSpace: "nowrap",
  },
  descCorta: {
    margin: "6px 0",
    fontSize: "13px",
    color: "#4b5563",
  },
  hintDetalle: {
    display: "block",
    fontSize: "11px",
    color: "#2563eb",
    marginBottom: "8px",
  },
  accionesCard: {
    display: "flex",
    gap: "8px",
    borderTop: "1px solid #f3f4f6",
    paddingTop: "8px",
  },
  btnCompletar: {
    flex: 1,
    backgroundColor: "#10b981",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    padding: "7px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
  },
  btnEliminar: {
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    borderRadius: "6px",
    padding: "7px 10px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
  },
  btnEliminarAncho: {
    width: "100%",
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    borderRadius: "8px",
    padding: "11px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "8px",
  },
  subtituloSeccion: {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "8px",
  },
  vacio: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "14px",
    padding: "20px 0",
  },
  btnVolver: {
    background: "none",
    border: "none",
    color: "#2563eb",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    padding: 0,
    marginBottom: "10px",
  },
  cardDetalle: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    padding: "14px",
    border: "1px solid #e5e7eb",
  },
  campoDetalle: {
    marginBottom: "12px",
  },
  etiquetaDetalle: {
    display: "block",
    fontSize: "12px",
    color: "#6b7280",
    marginBottom: "2px",
  },
  valorDetalle: {
    margin: 0,
    fontSize: "15px",
    color: "#111827",
    fontWeight: "500",
  },
  nav: {
    display: "flex",
    borderTop: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
  },
  navBtn: {
    flex: 1,
    padding: "12px 6px",
    border: "none",
    backgroundColor: "transparent",
    color: "#4b5563",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },
  navBtnActivo: {
    flex: 1,
    padding: "12px 6px",
    border: "none",
    backgroundColor: "#eff6ff",
    color: "#2563eb",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
    borderTop: "2px solid #2563eb",
  },
};
