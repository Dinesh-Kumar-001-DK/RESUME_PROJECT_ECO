import { useState } from "react";
import api from "../api";
import { getErrorMessage } from "../helpers";

// Shows the login form and sends the credentials to the backend.
function Login({ onLogin, onNavigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Checks simple form rules, then calls the login API.
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      onLogin(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Login failed. Please try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-section">
      <div className="container">
        <div className="row justify-content-center align-items-center g-5">
          <div className="col-lg-5 d-none d-lg-block">
            <div className="auth-side">
              <span className="eyebrow">WELCOME BACK</span>
              <h1>Your cart is waiting.</h1>
              <p>
                Log in to place an order and see your complete purchase history.
                Passwords are stored as BCrypt hashes, never as plain text.
              </p>
              <div className="auth-tip">Tip: use the same session to keep your cart.</div>
            </div>
          </div>

          <div className="col-md-8 col-lg-5">
            <div className="form-card">
              <span className="eyebrow">LOGIN</span>
              <h2>Sign in to ShopNest</h2>
              <p className="form-subtitle">Use the email and password you registered with.</p>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label" htmlFor="login-email">Email address</label>
                  <input
                    id="login-email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="login-password">Password</label>
                  <input
                    id="login-password"
                    type="password"
                    className="form-control"
                    placeholder="Your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                  />
                </div>
                <button type="submit" className="btn btn-brand w-100 btn-lg" disabled={loading}>
                  {loading ? "Signing in..." : "Login"}
                </button>
              </form>

              <p className="switch-text">
                New to ShopNest?{" "}
                <button className="text-button" onClick={() => onNavigate("register")}>
                  Create an account
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
