import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      // Login successful
      console.log("Logged in user:", data.user);

      // Redirect to dashboard
      window.location.href = "http://localhost:3001";
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <span className="brand-symbol">Z</span>
            <span>ZERODHA</span>
          </div>

          <div className="login-left-content">
            <span className="login-tag">SMARTER INVESTING</span>

            <h1>
              Invest in your
              <br />
              <span>future today.</span>
            </h1>

            <p>
              Welcome to your trading journey. Track your investments, manage
              your portfolio and make smarter financial decisions.
            </p>

            <div className="login-stats">
              <div>
                <h3>Simple</h3>
                <span>Trading experience</span>
              </div>

              <div>
                <h3>Secure</h3>
                <span>Account access</span>
              </div>
            </div>
          </div>

          <div className="login-left-footer">
            Your money. Your decisions. Your future.
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-wrapper">
            <div className="mobile-brand">
              <span className="brand-symbol">Z</span>
              <span>ZERODHA</span>
            </div>

            <div className="login-heading">
              <h2>Welcome back!</h2>
              <p>Enter your credentials to access your account.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="login-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-input-group">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  Remember me
                </label>

                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              {message && <div className="login-error">{message}</div>}

              <button type="submit" className="login-submit" disabled={loading}>
                {loading ? "Logging in..." : "Login to your account"}
              </button>
            </form>

            <div className="login-divider">
              <span>NEW TO ZERODHA?</span>
            </div>

            <p className="signup-link">
              Don't have an account?
              <Link to="/signup"> Create account</Link>
            </p>

            <p className="login-security">
              Secure access to your trading account
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
