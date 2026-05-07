import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
const Swal = require("sweetalert2");

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmitClick = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await loginUser(email, password);

      // ✅ Only allow admins (admin === "2")
      if (response.admin !== "2") {
        setLoading(false);
        Swal.fire({
          icon: "error",
          title: "Access Denied",
          text: "This portal is for administrators only.",
          showConfirmButton: true,
        });
        return;
      }

      localStorage.setItem("email", response.email);
      localStorage.setItem("userdetails", JSON.stringify(response));
      localStorage.setItem("id", response._id);
      localStorage.setItem("admin", response.admin);
      window.dispatchEvent(new Event("authChange"));

      Swal.fire({
        icon: "success",
        title: "Admin Access Granted",
        showConfirmButton: false,
        timer: 1500,
      });
      setTimeout(() => navigate("/admin/dashboard"), 1500);
    } catch (err) {
      setLoading(false);
      Swal.fire({
        icon: "warning",
        title: err.response?.data?.message || "Login failed",
        showConfirmButton: true,
      });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .adm-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'IBM Plex Sans', sans-serif;
          background: #0c0f14;
          position: relative;
          overflow: hidden;
        }

        /* Grid background */
        .adm-page::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,80,0,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,80,0,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        /* Glow */
        .adm-page::after {
          content: '';
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255,80,0,0.07) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .adm-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 460px;
          padding: 1.5rem;
        }

        /* Top bar */
        .adm-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
        }

        .adm-brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          color: rgba(255,255,255,0.4);
          font-size: 0.75rem;
          font-family: 'IBM Plex Mono', monospace;
          letter-spacing: 0.05em;
          text-decoration: none;
        }

        .adm-brand i { color: #ff5000; font-size: 1rem; }

        .adm-status {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.7rem;
          font-family: 'IBM Plex Mono', monospace;
          color: rgba(255,255,255,0.25);
          letter-spacing: 0.04em;
        }

        .adm-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 6px #22c55e;
        }

        /* Card */
        .adm-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,80,0,0.15);
          border-radius: 4px;
          padding: 2.5rem;
          position: relative;
        }

        /* Corner accents */
        .adm-card::before,
        .adm-card::after {
          content: '';
          position: absolute;
          width: 16px;
          height: 16px;
          border-color: #ff5000;
          border-style: solid;
        }

        .adm-card::before {
          top: -1px; left: -1px;
          border-width: 2px 0 0 2px;
        }

        .adm-card::after {
          bottom: -1px; right: -1px;
          border-width: 0 2px 2px 0;
        }

        .adm-header {
          margin-bottom: 2rem;
        }

        .adm-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          color: #ff5000;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.85rem;
        }

        .adm-label::before {
          content: '//';
          opacity: 0.5;
        }

        .adm-title {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.15;
          margin-bottom: 0.4rem;
          letter-spacing: -0.02em;
        }

        .adm-title span { color: #ff5000; }

        .adm-sub {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.25);
          letter-spacing: 0.02em;
        }

        /* Fields */
        .adm-field {
          margin-bottom: 1rem;
        }

        .adm-field-label {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.68rem;
          font-weight: 500;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .adm-field-label i { color: #ff5000; font-size: 0.6rem; }

        .adm-input-wrap {
          position: relative;
        }

        .adm-input {
          width: 100%;
          height: 50px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 3px;
          padding: 0 1rem 0 2.75rem;
          font-size: 0.88rem;
          font-family: 'IBM Plex Mono', monospace;
          color: #ffffff;
          outline: none;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
        }

        .adm-input::placeholder {
          color: rgba(255,255,255,0.15);
          font-size: 0.8rem;
        }

        .adm-input:focus {
          border-color: #ff5000;
          background: rgba(255,80,0,0.04);
          box-shadow: 0 0 0 3px rgba(255,80,0,0.08);
        }

        .adm-input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255,80,0,0.4);
          font-size: 0.8rem;
          pointer-events: none;
        }

        .adm-input.pr { padding-right: 3rem; }

        .adm-toggle-pw {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: rgba(255,255,255,0.2);
          cursor: pointer;
          font-size: 0.8rem;
          padding: 0;
          transition: color 0.2s;
        }

        .adm-toggle-pw:hover { color: rgba(255,255,255,0.6); }

        /* Button */
        .adm-btn {
          width: 100%;
          height: 52px;
          background: #ff5000;
          color: #ffffff;
          border: none;
          border-radius: 3px;
          font-size: 0.9rem;
          font-weight: 600;
          font-family: 'IBM Plex Mono', monospace;
          letter-spacing: 0.04em;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          margin-top: 1.75rem;
          transition: background 0.2s, box-shadow 0.2s, transform 0.15s;
          position: relative;
          overflow: hidden;
        }

        .adm-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.2s;
        }

        .adm-btn:hover:not(:disabled)::before { opacity: 1; }

        .adm-btn:hover:not(:disabled) {
          background: #e04500;
          box-shadow: 0 4px 24px rgba(255,80,0,0.4);
          transform: translateY(-1px);
        }

        .adm-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .adm-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* Footer */
        .adm-footer-sep { color: rgba(255,255,255,0.1); font-size: 0.7rem; }
      `}</style>

      <div className="adm-page">
        <div className="adm-container">
          <div className="adm-topbar">
            <Link to="/" className="adm-brand">
              <i className="fa fa-tooth"></i> MediCare
            </Link>
            <div className="adm-status">
              <div className="adm-status-dot"></div>
              SYSTEM ONLINE
            </div>
          </div>

          <div className="adm-card">
            <div className="adm-header">
              <div className="adm-label">Admin Access</div>
              <h1 className="adm-title">
                Control <span>Panel</span>
              </h1>
              <p className="adm-sub">
                // restricted — authorized personnel only
              </p>
            </div>

            <form onSubmit={handleSubmitClick}>
              <div className="adm-field">
                <div className="adm-field-label">
                  <i className="fas fa-at"></i> Email
                </div>
                <div className="adm-input-wrap">
                  <i className="far fa-envelope adm-input-icon"></i>
                  <input
                    type="email"
                    className="adm-input"
                    placeholder="admin@medicare.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="adm-field">
                <div className="adm-field-label">
                  <i className="fas fa-key"></i> Password
                </div>
                <div className="adm-input-wrap">
                  <i className="fas fa-lock adm-input-icon"></i>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="adm-input pr"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="adm-toggle-pw"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    <i
                      className={`fas fa-${showPassword ? "eye-slash" : "eye"}`}
                    ></i>
                  </button>
                </div>
              </div>

              {/* ❌ No forgot password for admin */}

              <button className="adm-btn" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <div className="adm-spinner"></div> AUTHENTICATING…
                  </>
                ) : (
                  <>
                    <i className="fas fa-terminal"></i> AUTHENTICATE
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
