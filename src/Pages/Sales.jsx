import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Sales() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || null;

  const API_PRODUCTS = "http://localhost:3000/api/products";
  const API_SALES = "http://localhost:3000/api/sales";

  useEffect(() => {
    fetch(API_PRODUCTS)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (!user) {
    return (
      <div className="auth-bg">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔒</div>
          <h2>Sesión requerida</h2>
          <p style={{ margin: "8px 0 20px" }}>Debes iniciar sesión para ver la tienda</p>
          <Link to="/" className="btn btn-primary">Ir al login</Link>
        </div>
      </div>
    );
  }

  const addProduct = (product) => {
    const existing = cart.find((p) => p._id === product._id);
    if (existing) {
      if (existing.quantity >= product.stock) { alert("Stock máximo alcanzado"); return; }
      setCart(cart.map((p) => p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p));
    } else {
      if (product.stock <= 0) { alert("Sin stock ❌"); return; }
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (_id) => {
    setCart(cart.map((p) => {
      if (p._id === _id) {
        if (p.quantity >= p.stock) { alert("Stock máximo"); return p; }
        return { ...p, quantity: p.quantity + 1 };
      }
      return p;
    }));
  };

  const decreaseQty = (_id) => {
    setCart(cart.map((p) => p._id === _id ? { ...p, quantity: p.quantity - 1 } : p).filter((p) => p.quantity > 0));
  };

  const removeProduct = (_id) => setCart(cart.filter((p) => p._id !== _id));

  const total = cart.reduce((acc, p) => acc + p.price * p.quantity, 0);

  const handleSave = async () => {
    if (cart.length === 0) { alert("Agrega productos al carrito"); return; }

    const res = await fetch(API_SALES, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user._id,
        products: cart.map((p) => ({ _id: p._id, quantity: p.quantity })),
      }),
    });

    const data = await res.json();

    if (!res.ok) { alert(data.message); return; }

    alert("¡Compra realizada exitosamente! 🚀");
    setCart([]);

    fetch(API_PRODUCTS).then((r) => r.json()).then((d) => setProducts(Array.isArray(d) ? d : []));
  };

  const isAdmin = user?.role === "admin";

  return (
    <div className="page-wrapper">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">⚡ VentasPro</div>
          <nav className="sidebar-nav">
            <span className="sidebar-section">General</span>
            <Link to="/dashboard" className="sidebar-link">🏠 Inicio</Link>

            {isAdmin ? (
              <>
                <span className="sidebar-section">Administración</span>
                <Link to="/products" className="sidebar-link">📦 Productos</Link>
                <Link to="/clients" className="sidebar-link">👥 Clientes</Link>
                <Link to="/sales" className="sidebar-link active">🛍️ Nueva Venta</Link>
              </>
            ) : (
              <>
                <span className="sidebar-section">Mi cuenta</span>
                <Link to="/sales" className="sidebar-link active">🛍️ Tienda</Link>
                <Link to="/mis-compras" className="sidebar-link">🧾 Mis Compras</Link>
              </>
            )}
          </nav>
        </div>
        <button onClick={() => { localStorage.removeItem("user"); navigate("/"); }} className="btn btn-logout btn-full">
          🚪 Cerrar sesión
        </button>
      </aside>

      {/* CONTENIDO */}
      <main className="main-content">
        <div className="page-header">
          <h1>🛍️ Tienda</h1>
          <p>Explora nuestros productos disponibles</p>
        </div>

        <div className="app-container">
          {/* PRODUCTOS */}
          <div>
            <h2 style={{ marginBottom: "16px" }}>Productos disponibles</h2>

            {loading ? (
              <div className="empty-state"><div className="empty-state-icon">⏳</div><p>Cargando productos...</p></div>
            ) : products.length === 0 ? (
              <div className="empty-state"><div className="empty-state-icon">📦</div><p>No hay productos disponibles</p></div>
            ) : (
              <div className="products-grid">
                {products.map((p) => (
                  <div key={p._id} className="product-card">
                    <div className="product-name">{p.name}</div>
                    <div className="product-price">${p.price}</div>
                    <div className="product-stock">
                      {p.stock > 3
                        ? <span className="badge badge-success">✅ Stock: {p.stock}</span>
                        : p.stock > 0
                        ? <span className="badge badge-warning">⚠️ Últimas {p.stock}</span>
                        : <span className="badge badge-danger">❌ Agotado</span>
                      }
                    </div>
                    <button
                      className="btn btn-success"
                      style={{ marginTop: "auto" }}
                      onClick={() => addProduct(p)}
                      disabled={p.stock <= 0}
                    >
                      + Agregar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CARRITO */}
          <div className="cart-box">
            <h2>🛒 Carrito {cart.length > 0 && <span className="badge badge-success" style={{ marginLeft: "8px" }}>{cart.length}</span>}</h2>

            {cart.length === 0 ? (
              <div className="empty-state" style={{ padding: "24px" }}>
                <div className="empty-state-icon">🛒</div>
                <p>Tu carrito está vacío</p>
              </div>
            ) : (
              <>
                {cart.map((p) => (
                  <div key={p._id} className="cart-item">
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{p.name}</div>
                      <div style={{ color: "#34d399", fontSize: "0.85rem" }}>${p.price} c/u</div>
                    </div>
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => decreaseQty(p._id)}>−</button>
                      <span className="qty-value">{p.quantity}</span>
                      <button className="qty-btn" onClick={() => increaseQty(p._id)}>+</button>
                    </div>
                    <button
                      className="btn btn-danger btn-sm"
                      style={{ marginLeft: "8px" }}
                      onClick={() => removeProduct(p._id)}
                    >
                      ×
                    </button>
                  </div>
                ))}

                <div className="cart-total">
                  Total: ${total.toLocaleString()}
                </div>

                <button className="btn btn-primary btn-full" onClick={handleSave}>
                  💳 Confirmar compra
                </button>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Sales;
