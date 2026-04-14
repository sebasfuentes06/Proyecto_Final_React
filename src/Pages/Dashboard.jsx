import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // Protección de ruta
  if (!user) {
    navigate("/");
    return null;
  }

  useEffect(() => {
    fetch("http://localhost:3000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => {});

    if (user?.role === "admin") {
      fetch("http://localhost:3000/api/sales/" + user._id)
        .then((res) => res.json())
        .then((data) => setSales(data))
        .catch(() => {});
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const totalSales = sales.reduce((acc, s) => acc + s.total, 0);
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.stock <= 3);

  return (
    <div className="page-wrapper">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">⚡ VentasPro</div>

          <nav className="sidebar-nav">
            <span className="sidebar-section">General</span>
            <Link to="/dashboard" className="sidebar-link active">🏠 Inicio</Link>

            {user?.role === "admin" && (
              <>
                <span className="sidebar-section">Administración</span>
                <Link to="/products" className="sidebar-link">📦 Productos</Link>
                <Link to="/clients" className="sidebar-link">👥 Clientes</Link>
                <Link to="/sales" className="sidebar-link">🛍️ Nueva Venta</Link>
              </>
            )}

            {user?.role === "client" && (
              <>
                <span className="sidebar-section">Mi cuenta</span>
                <Link to="/sales" className="sidebar-link">🛍️ Tienda</Link>
                <Link to="/mis-compras" className="sidebar-link">🧾 Mis Compras</Link>
              </>
            )}
          </nav>
        </div>

        <div>
          <div style={{
            padding: "12px 16px",
            background: "var(--bg-hover)",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--border)",
            marginBottom: "12px",
          }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginBottom: "2px" }}>
              {user?.role === "admin" ? "👑 Administrador" : "👤 Cliente"}
            </div>
            <div style={{ fontSize: "0.85rem", color: "var(--text)", fontWeight: 600, wordBreak: "break-all" }}>
              {user?.email}
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-logout btn-full">
            🚪 Cerrar sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO */}
      <main className="main-content">
        <div className="page-header">
          <h1>
            {user?.role === "admin" ? "Panel de Control" : "Mi Panel"}
          </h1>
          <p>
            {user?.role === "admin"
              ? "Resumen general del sistema"
              : `Bienvenido de vuelta, ${user?.email}`}
          </p>
        </div>

        {/* ADMIN: estadísticas */}
        {user?.role === "admin" && (
          <>
            <div className="stats-grid">
              <div className="stat-card blue">
                <div className="stat-icon">💰</div>
                <div className="stat-value">${totalSales.toLocaleString()}</div>
                <div className="stat-label">Total en ventas</div>
              </div>
              <div className="stat-card green">
                <div className="stat-icon">📦</div>
                <div className="stat-value">{totalProducts}</div>
                <div className="stat-label">Productos activos</div>
              </div>
              <div className="stat-card pink">
                <div className="stat-icon">⚠️</div>
                <div className="stat-value">{lowStock.length}</div>
                <div className="stat-label">Stock bajo</div>
              </div>
              <div className="stat-card orange">
                <div className="stat-icon">🛒</div>
                <div className="stat-value">{sales.length}</div>
                <div className="stat-label">Ventas registradas</div>
              </div>
            </div>

            {/* Accesos rápidos */}
            <div className="card" style={{ marginBottom: "24px" }}>
              <h2 style={{ marginBottom: "16px" }}>⚡ Accesos rápidos</h2>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link to="/products" className="btn btn-primary">📦 Gestionar Productos</Link>
                <Link to="/clients" className="btn btn-success">👥 Ver Clientes</Link>
                <Link to="/sales" className="btn btn-ghost">🛍️ Nueva Venta</Link>
              </div>
            </div>

            {/* Stock bajo */}
            {lowStock.length > 0 && (
              <div className="card">
                <h2 style={{ marginBottom: "16px" }}>
                  ⚠️ Productos con stock bajo
                  <span className="badge badge-danger" style={{ marginLeft: "10px" }}>{lowStock.length}</span>
                </h2>
                {lowStock.map((p) => (
                  <div key={p._id} className="alert-card">
                    <span className="alert-card-name">{p.name}</span>
                    <span className="alert-card-stock">Stock: {p.stock} unidades</span>
                  </div>
                ))}
              </div>
            )}

            {lowStock.length === 0 && (
              <div className="card" style={{ textAlign: "center", padding: "32px" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "8px" }}>✅</div>
                <p style={{ fontWeight: 600, color: "var(--text)" }}>Todo el stock está en orden</p>
              </div>
            )}
          </>
        )}

        {/* CLIENTE */}
        {user?.role === "client" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <Link to="/sales" style={{ textDecoration: "none" }}>
              <div className="card" style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.1))",
                border: "1px solid rgba(16,185,129,0.3)",
                cursor: "pointer",
                textAlign: "center",
                padding: "32px",
              }}>
                <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🛍️</div>
                <h2>Ir a la Tienda</h2>
                <p>Explora y compra productos</p>
              </div>
            </Link>
            <Link to="/mis-compras" style={{ textDecoration: "none" }}>
              <div className="card" style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
                border: "1px solid rgba(99,102,241,0.3)",
                cursor: "pointer",
                textAlign: "center",
                padding: "32px",
              }}>
                <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🧾</div>
                <h2>Mis Compras</h2>
                <p>Historial de pedidos</p>
              </div>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
