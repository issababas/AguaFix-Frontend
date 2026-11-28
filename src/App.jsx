
import { useEffect, useState } from "react";
import {
  Droplets,
  LogOut,
  UserRound,
} from "lucide-react";

import Auth from "./pages/Auth";
import Reports from "./pages/Reports";
import { loginUser, registerUser } from "./services/api";
import "./App.css";

function App() {
  const [session, setSession] = useState(() => {
    const savedToken = localStorage.getItem("aguafix_token");
    const savedUser = localStorage.getItem("aguafix_user");

    if (!savedToken || !savedUser) return null;

    try {
      return {
        token: savedToken,
        user: JSON.parse(savedUser),
      };
    } catch {
      localStorage.removeItem("aguafix_token");
      localStorage.removeItem("aguafix_user");
      return null;
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "AguaFix | Gestión de reportes";
  }, []);

  const saveSession = (data) => {
    if (!data.token || !data.user) {
      throw new Error(
        "El servidor no devolvió los datos de sesión esperados."
      );
    }

    localStorage.setItem("aguafix_token", data.token);
    localStorage.setItem("aguafix_user", JSON.stringify(data.user));

    setSession({
      token: data.token,
      user: data.user,
    });

    setError("");
  };

  const handleLogin = async (credentials) => {
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(credentials);
      saveSession(data);
    } catch (err) {
      setError(err.message || "No fue posible iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (userData) => {
    setLoading(true);
    setError("");

    try {
      const data = await registerUser(userData);
      saveSession(data);
    } catch (err) {
      setError(err.message || "No fue posible crear la cuenta.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("aguafix_token");
    localStorage.removeItem("aguafix_user");
    setSession(null);
    setError("");
  };

  if (!session) {
    return (
      <Auth
        onLogin={handleLogin}
        onRegister={handleRegister}
        loading={loading}
        error={error}
      />
    );
  }

  const userName =
    session.user.name || session.user.email || "Usuario";

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div className="brand dashboard-brand">
          <div className="brand-icon">
            <Droplets size={26} />
          </div>
          <span>AguaFix</span>
        </div>

        <div className="header-user">
          <div className="user-avatar">
            <UserRound size={20} />
          </div>

          <span>{userName}</span>

          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <Reports token={session.token} />

        <footer className="dashboard-footer">
          AguaFix · Cuidemos el agua juntos.
        </footer>
      </section>
    </main>
  );
}

export default App;
