import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function MySales() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;
    fetch(`http://localhost:3000/api/sales/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
        setSales(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  },[]);

  return (
    <div className="page-wrapper">
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">⚡ VentasPro</div>
          <nav className="sidebar-nav">
            <span className="sidebar-section">General</span>
            <Link to="/dashboard" className="sidebar-link">🏠 Inicio</Link>
            <span className="sidebar-section">Mi cuenta</span>
            <Link to="/sales" className="sidebar-link">🛍️ Tienda</Link>
            <Link to="/mis-compras" className="sidebar-link active">🧾 Mis Compras</Link>
          </nav>
        </div>
        <button onClick={() => { localStorage.removeItem("user"); navigate("/"); }} className="btn btn-logout btn-full">
          🚪 Cerrar sesión
        </button>
      </aside>

      <main className="main-content">
        <div className="page-header">
          <h1>Mis Compras 🧾</h1>
          <p>Historial completo de tus pedidos</p>
        </div>

        {loading ? (
          <div className="empty-state"><div className="empty-state-icon">⏳</div><p>Cargando historial...</p></div>
        ) : sales.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🧾</div>
            <p>No tienes compras aún</p>
            <Link to="/sales" className="btn btn-primary" style={{ marginTop: "16px" }}>
              Ir a la tienda
            </Link>
          </div>
        ) : (
          sales.map((sale) => (
            <div key={sale._id} className="sale-card">
              <div className="sale-header">
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", marginBottom: "2px" }}>
                    📅 {new Date(sale.date).toLocaleString("es-CO")}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    {sale.products.length} producto(s)
                  </div>
                </div>
                <div className="sale-total">${sale.total.toLocaleString()}</div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {sale.products.map((p, i) => (
                  <div key={i} style={{
                    background: "var(--bg-hover)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-xs)",
                    padding: "6px 12px",
                    fontSize: "0.85rem",
                  }}>
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    <span style={{ color: "var(--text-muted)" }}> × {p.quantity}</span>
                    <span style={{ color: "#34d399", marginLeft: "6px" }}>${p.price * p.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default MySales;
