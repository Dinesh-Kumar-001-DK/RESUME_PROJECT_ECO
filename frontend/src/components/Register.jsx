import { useState } from "react";
import api from "../api";
import { getErrorMessage } from "../helpers";

// Shows the registration form and creates a new account.
function Register({ onNavigate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Validates the form and sends the new account details to the API.
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/auth/register", { name, email, password });
      setSuccess(response.data.message);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <section className="auth-section">
        <div className="container">
          <div className="form-card success-card">
            <div className="success-icon">✓</div>
            <h2>Account created</h2>
            <p>{success}</p>
            <button className="btn btn-brand" onClick={() => onNavigate("login")}>
              Go to login
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="auth-section">
      <div className="container">
        <div className="row justify-content-center align-items-center g-5">
          <div className="col-lg-5 d-none d-lg-block">
            <div className="auth-side">
              <span className="eyebrow">JOIN THE SHOP</span>
              <h1>One account. Simple checkout.</h1>
              <p>
                Create an account to place orders and keep track of your purchases.
                Your password is hashed on the server before it is saved.
              </p>
              <div className="auth-tip">You can fill your cart before you register.</div>
            </div>
          </div>

          <div className="col-md-8 col-lg-5">
            <div className="form-card">
              <span className="eyebrow">REGISTER</span>
              <h2>Create your account</h2>
              <p className="form-subtitle">It takes less than a minute.</p>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label" htmlFor="register-name">Full name</label>
                  <input
                    id="register-name"
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="register-email">Email address</label>
                  <input
                    id="register-email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="register-password">Password</label>
                  <input
                    id="register-password"
                    type="password"
                    className="form-control"
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="register-confirm">Confirm password</label>
                  <input
                    id="register-confirm"
                    type="password"
                    className="form-control"
                    placeholder="Type the password again"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                  />
                </div>
                <button type="submit" className="btn btn-brand w-100 btn-lg" disabled={loading}>
                  {loading ? "Creating account..." : "Create account"}
                </button>
              </form>

              <p className="switch-text">
                Already have an account?{" "}
                <button className="text-button" onClick={() => onNavigate("login")}>
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
