
import { useState } from "react";
import {
  Droplets,
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function Auth({ onLogin, onRegister, error, loading }) {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isRegister) {
      onRegister(form);
    } else {
      onLogin({
        email: form.email,
        password: form.password,
      });
    }
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="visual-content">
          <div className="brand">
            <div className="brand-icon">
              <Droplets size={27} />
            </div>
            <span>AguaFix</span>
          </div>

          <div className="visual-message">
            <span className="eyebrow">CUIDEMOS EL AGUA JUNTOS</span>
            <h1>
              Cada reporte
              <br />
              cuenta.
            </h1>
            <p>
              Ayúdanos a construir una comunidad más responsable.
              Reporta fugas, daños y problemas en el suministro de agua.
            </p>
          </div>

          <div className="visual-footer">
            <ShieldCheck size={19} />
            <span>Una comunidad conectada hace la diferencia.</span>
          </div>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-card">
          <div className="mobile-brand">
            <div className="brand-icon">
              <Droplets size={25} />
            </div>
            <span>AguaFix</span>
          </div>

          <div className="form-heading">
            <span className="eyebrow">
              {isRegister ? "ÚNETE A AGUAFIX" : "BIENVENIDA"}
            </span>

            <h2>
              {isRegister ? "Crea tu cuenta" : "Qué gusto tenerte aquí"}
            </h2>

            <p>
              {isRegister
                ? "Regístrate para comenzar a reportar."
                : "Ingresa tus datos para continuar."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <div className="form-group">
                <label htmlFor="name">Nombre completo</label>
                <div className="input-wrapper">
                  <User size={19} />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Tu nombre"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <div className="input-wrapper">
                <Mail size={19} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <div className="input-wrapper">
                <Lock size={19} />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 6 caracteres"
                  value={form.password}
                  onChange={handleChange}
                  minLength={6}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle className="spinner" size={19} />
                  Procesando...
                </>
              ) : (
                <>
                  {isRegister ? "Crear cuenta" : "Iniciar sesión"}
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <div className="auth-switch">
            {isRegister ? "¿Ya tienes una cuenta?" : "¿Todavía no tienes cuenta?"}
            <button type="button" onClick={toggleMode} disabled={loading}>
              {isRegister ? "Inicia sesión" : "Regístrate"}
            </button>
          </div>

          <p className="auth-legal">
            <ShieldCheck size={15} />
            Tus datos se utilizan para gestionar tus reportes.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Auth;
