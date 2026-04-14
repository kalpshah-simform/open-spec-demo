import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { useAuth } from "./contexts/AuthContext";

function App() {
  const [authState, setAuthState] = useState<"login" | "register">("login");
  const [message, setMessage] = useState<string | null>(null);
  const { user, login, register, logout } = useAuth();

  const handleLogin = async (username: string, password: string) => {
    // username field is used as email in this app
    await login(username, password);
    setMessage(null);
  };

  const handleRegister = async (
    username: string,
    password: string,
    name: string,
  ) => {
    await register(username, password, name);
    setMessage("Registration successful! Please log in.");
    setAuthState("login");
  };

  const handleLogout = () => {
    logout();
    setAuthState("login");
    setMessage("Logged out successfully.");
  };

  return (
    <section id="center">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>Authentication Demo</h1>
        {user ? (
          <>
            <div className="profile-menu">
              <span>Welcome, {user && (user.email ?? user.userId)}!</span>
              <button className="main-button" onClick={handleLogout}>
                Logout
              </button>
            </div>
            {message && <div className="auth-message">{message}</div>}
          </>
        ) : (
          <>
            {authState === "login" ? (
              <>
                <LoginForm onLogin={handleLogin} />
                <div style={{ marginTop: 8 }}>
                  <span>Don&apos;t have an account? </span>
                  <button
                    className="main-button"
                    onClick={() => setAuthState("register")}
                  >
                    Register
                  </button>
                </div>
              </>
            ) : (
              <>
                <RegisterForm onRegister={handleRegister} />
                <div style={{ marginTop: 8 }}>
                  <span>Already have an account? </span>
                  <button
                    className="main-button"
                    onClick={() => setAuthState("login")}
                  >
                    Login
                  </button>
                </div>
              </>
            )}
            {message && <div className="auth-message">{message}</div>}
          </>
        )}
      </div>
    </section>
  );
}

export default App;
