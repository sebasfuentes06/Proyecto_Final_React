import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Clients() {
  const [clients, setClients] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    return <div className="auth-bg"><div className="auth-card"><h2 style={{textAlign:"center"}}>⛔ Acceso denegado</h2></div></div>;
  }

  useEffect(() => {
    fetch("http://localhost:3000/api/users")
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch(() => {});
  }, []);

  return (
    <div className="page-wrapper">
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">⚡ VentasPro</div>
          <nav className="sidebar-nav">
            <span className="sidebar-section">General</span>
            <Link to="/dashboard" className="sidebar-link">🏠 Inicio</Link>
            <span className="sidebar-section">Administración</span>
            <Link to="/products" className="sidebar-link">📦 Productos</Link>
            <Link to="/clients" className="sidebar-link active">👥 Clientes</Link>
            <Link to="/sales" className="sidebar-link">🛍️ Nueva Venta</Link>
          </nav>
        </div>
        <button onClick={() => { localStorage.removeItem("user"); navigate("/"); }} className="btn btn-logout btn-full">
          🚪 Cerrar sesión
        </button>
      </aside>

      <main className="main-content">
        <div className="page-header">
          <h1>Clientes 👥</h1>
          <p>Usuarios registrados en el sistema</p>
        </div>

        {clients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <p>No hay clientes registrados aún</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c, i) => (
                  <tr key={c._id}>
                    <td style={{ color: "var(--text-dim)" }}>{i + 1}</td>
                    <td><strong>{c.name || "Sin nombre"}</strong></td>
                    <td style={{ color: "var(--text-muted)" }}>{c.email}</td>
                    <td>
                      <span className="badge badge-success">👤 Cliente</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default Clients;
