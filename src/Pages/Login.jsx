import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Todos los campos son obligatorios");
      return;
    }

    setLoading(true);

    const res = await fetch("http://localhost:3000/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      alert(data.message || "Credenciales incorrectas");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));

    if (data.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/sales");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-text">⚡ VentasPro</div>
          <div className="auth-logo-sub">Sistema de gestión empresarial</div>
        </div>

        <h2 className="auth-title">Bienvenido de vuelta</h2>
        <p className="auth-subtitle">Ingresa tus credenciales para continuar</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Correo electrónico</label>
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="correo@ejemplo.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              className="form-input"
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            style={{ marginTop: "8px", padding: "14px" }}
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        <div className="auth-divider">o</div>

        <p style={{ textAlign: "center", fontSize: "0.9rem", color: "var(--text-muted)" }}>
          ¿No tienes cuenta?{" "}
          <Link to="/register" style={{ color: "#a5b4fc", fontWeight: 600, textDecoration: "none" }}>
            Regístrate gratis
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
