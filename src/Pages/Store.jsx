import { useState, useEffect } from "react";

function Store() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const API_PRODUCTS = "http://localhost:3000/api/products";
  const API_SALES = "http://localhost:3000/api/sales";

  useEffect(() => {
    fetch(API_PRODUCTS)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const addProduct = (product) => {
    const existing = cart.find((p) => p._id === product._id);

    if (existing) {
      if (existing.quantity >= product.stock) {
        alert("Stock máximo");
        return;
      }

      setCart(
        cart.map((p) =>
          p._id === product._id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      );
    } else {
      if (product.stock <= 0) {
        alert("Sin stock");
        return;
      }

      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (_id) => {
    setCart(
      cart.map((p) =>
        p._id === _id && p.quantity < p.stock
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );
  };

  const decreaseQty = (_id) => {
    setCart(
      cart
        .map((p) =>
          p._id === _id ? { ...p, quantity: p.quantity - 1 } : p
        )
        .filter((p) => p.quantity > 0)
    );
  };

  const total = cart.reduce(
    (acc, p) => acc + p.price * p.quantity,
    0
  );

  const handleBuy = async () => {
    if (cart.length === 0) {
      alert("Carrito vacío");
      return;
    }

    try {
      const res = await fetch(API_SALES, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user._id,
          products: cart.map((p) => ({
            _id: p._id,
            quantity: p.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Compra realizada 🚀");
      setCart([]);

      // recargar productos
      fetch(API_PRODUCTS)
        .then((res) => res.json())
        .then((data) => setProducts(data));

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>🛍️ Tienda</h1>

      <div className="app-container">

        {/* PRODUCTOS */}
        <div className="products-grid">
          {products.map((p) => (
            <div key={p._id} className="product-card">
              <h3>{p.name}</h3>
              <p>${p.price}</p>
              <small>Stock: {p.stock}</small>

              <button
                className="btn btn-success"
                onClick={() => addProduct(p)}
              >
                Agregar
              </button>
            </div>
          ))}
        </div>

        {/* CARRITO */}
        <div className="cart-box">
          <h2>🛒 Carrito</h2>

          {cart.map((p) => (
            <div key={p._id} className="cart-item">
              {p.name} x {p.quantity}

              <div>
                <button onClick={() => decreaseQty(p._id)}>-</button>
                <button onClick={() => increaseQty(p._id)}>+</button>
              </div>
            </div>
          ))}

          <h3>Total: ${total}</h3>

          <button className="btn btn-primary" onClick={handleBuy}>
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Store;