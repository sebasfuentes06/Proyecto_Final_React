import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.password || !form.confirmPassword) {
      return alert("Todos los campos son obligatorios");
    }

    if (form.password !== form.confirmPassword) {
      return alert("Las contraseñas no coinciden");
    }

    setLoading(true);

    const res = await fetch("http://localhost:3000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name, email: form.email, phone: form.phone,
        password: form.password, role: "client",
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      return alert(data.message || "Error al registrar");
    }

    alert("¡Cuenta creada exitosamente! 🚀");
    navigate("/");
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-text">⚡ VentasPro</div>
          <div className="auth-logo-sub">Crea tu cuenta gratis</div>
        </div>

        <h2 className="auth-title">Crear cuenta</h2>
        <p className="auth-subtitle">Completa el formulario para registrarte</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nombre completo</label>
            <input className="form-input" name="name" placeholder="Tu nombre" value={form.name} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Correo</label>
              <input className="form-input" type="email" name="email" placeholder="correo@ejemplo.com" value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Teléfono</label>
              <input className="form-input" name="phone" placeholder="+57 300..." value={form.phone} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input className="form-input" type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirmar</label>
              <input className="form-input" type="password" name="confirmPassword" placeholder="••••••••" value={form.confirmPassword} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: "8px", padding: "14px" }} disabled={loading}>
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <div className="auth-divider">o</div>

        <p style={{ textAlign: "center", fontSize: "0.9rem", color: "var(--text-muted)" }}>
          ¿Ya tienes cuenta?{" "}
          <Link to="/" style={{ color: "#a5b4fc", fontWeight: 600, textDecoration: "none" }}>
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
