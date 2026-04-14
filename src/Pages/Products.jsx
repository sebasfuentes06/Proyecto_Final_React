import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ _id: null, name: "", price: "", stock: "" });
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const API = "http://localhost:3000/api/products";

  if (!user || user.role !== "admin") {
    return <div className="auth-bg"><div className="auth-card"><h2 style={{textAlign:"center"}}>⛔ Acceso denegado</h2></div></div>;
  }

  const fetchProducts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) return alert("Completa todos los campos");

    const body = { name: form.name, price: Number(form.price), stock: Number(form.stock) };

    if (editing) {
      await fetch(`${API}/${form._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      alert("Producto actualizado ✅");
    } else {
      await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      alert("Producto agregado 🚀");
    }

    fetchProducts();
    setForm({ _id: null, name: "", price: "", stock: "" });
    setEditing(false);
  };

  const handleDelete = async (_id) => {
    if (!confirm("¿Eliminar producto?")) return;
    await fetch(`${API}/${_id}`, { method: "DELETE" });
    fetchProducts();
  };

  const handleEdit = (product) => { setForm(product); setEditing(true); };

  return (
    <div className="page-wrapper">
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">⚡ VentasPro</div>
          <nav className="sidebar-nav">
            <span className="sidebar-section">General</span>
            <Link to="/dashboard" className="sidebar-link">🏠 Inicio</Link>
            <span className="sidebar-section">Administración</span>
            <Link to="/products" className="sidebar-link active">📦 Productos</Link>
            <Link to="/clients" className="sidebar-link">👥 Clientes</Link>
            <Link to="/sales" className="sidebar-link">🛍️ Nueva Venta</Link>
          </nav>
        </div>
        <button onClick={() => { localStorage.removeItem("user"); navigate("/"); }} className="btn btn-logout btn-full">
          🚪 Cerrar sesión
        </button>
      </aside>

      <main className="main-content">
        <div className="page-header">
          <h1>Productos 📦</h1>
          <p>Administra el inventario de tu tienda</p>
        </div>

        {/* FORMULARIO */}
        <div className="card" style={{ marginBottom: "24px" }}>
          <h2 style={{ marginBottom: "16px" }}>{editing ? "✏️ Editar Producto" : "➕ Nuevo Producto"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nombre</label>
                <input className="form-input" type="text" name="name" placeholder="Nombre del producto" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Precio ($)</label>
                <input className="form-input" type="number" name="price" placeholder="0.00" value={form.price} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Stock</label>
                <input className="form-input" type="number" name="stock" placeholder="0" value={form.stock} onChange={handleChange} />
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" className="btn btn-primary">
                {editing ? "💾 Actualizar" : "➕ Agregar"}
              </button>
              {editing && (
                <button type="button" className="btn btn-ghost" onClick={() => { setForm({ _id: null, name: "", price: "", stock: "" }); setEditing(false); }}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* LISTA */}
        {products.length === 0 ? (
          <div className="empty-state"><div className="empty-state-icon">📦</div><p>No hay productos aún</p></div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td><strong>{p.name}</strong></td>
                    <td style={{ color: "#34d399", fontWeight: 700 }}>${p.price}</td>
                    <td>{p.stock}</td>
                    <td>
                      {p.stock <= 3
                        ? <span className="badge badge-danger">⚠️ Bajo</span>
                        : <span className="badge badge-success">✅ OK</span>
                      }
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(p)}>✏️ Editar</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id)}>🗑️ Borrar</button>
                      </div>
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

export default Products;
