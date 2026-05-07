import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
const Swal = require("sweetalert2");

const DoctorLogin = () => {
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

      // ✅ Only allow doctors (admin === "1")
      if (response.admin !== "1") {
        setLoading(false);
        Swal.fire({
          icon: "error",
          title: "Access Denied",
          text: "This portal is for doctors only. Please use the correct login page.",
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
        title: "Welcome, Doctor!",
        showConfirmButton: false,
        timer: 1500,
      });
      setTimeout(() => navigate("/doctor/dashboard"), 1500);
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
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .doc-page {
          min-height: 100vh;
          display: flex;
          font-family: 'Outfit', sans-serif;
          background: #f0f4f8;
        }

        /* Left panel */
        .doc-panel {
          width: 420px;
          flex-shrink: 0;
          background: linear-gradient(160deg, #0d3b5e 0%, #1a6fa8 50%, #0a8c7a 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 2.5rem;
          position: relative;
          overflow: hidden;
        }

        .doc-panel::before {
          content: '';
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
          top: -80px;
          right: -80px;
        }

        .doc-panel::after {
          content: '';
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          bottom: -60px;
          left: -60px;
        }

        .doc-panel-logo {
          width: 72px;
          height: 72px;
          background: rgba(255,255,255,0.12);
          border: 1.5px solid rgba(255,255,255,0.2);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #7de8d8;
          font-size: 1.8rem;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
          backdrop-filter: blur(10px);
        }

        .doc-panel-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 800;
          color: #ffffff;
          text-align: center;
          line-height: 1.2;
          position: relative;
          z-index: 1;
          margin-bottom: 1rem;
        }

        .doc-panel-sub {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.65);
          text-align: center;
          position: relative;
          z-index: 1;
          line-height: 1.6;
          margin-bottom: 2.5rem;
        }

        .doc-panel-features {
          list-style: none;
          position: relative;
          z-index: 1;
          width: 100%;
        }

        .doc-panel-features li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: rgba(255,255,255,0.8);
          font-size: 0.875rem;
          font-weight: 500;
          padding: 0.6rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .doc-panel-features li:last-child { border-bottom: none; }

        .doc-panel-features li i {
          color: #7de8d8;
          font-size: 0.9rem;
          width: 16px;
          text-align: center;
        }

        /* Right form area */
        .doc-main {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .doc-card {
          background: #ffffff;
          border-radius: 24px;
          box-shadow: 0 12px 56px rgba(13,59,94,0.10);
          padding: 2.75rem 2.5rem;
          width: 100%;
          max-width: 420px;
        }

        .doc-card-header {
          margin-bottom: 2rem;
        }

        .doc-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #e6f7f4;
          color: #0a8c7a;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 0.3rem 0.75rem;
          border-radius: 50px;
          margin-bottom: 0.85rem;
        }

        .doc-badge i { font-size: 0.65rem; }

        .doc-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.85rem;
          font-weight: 700;
          color: #0d3b5e;
          margin-bottom: 0.3rem;
          line-height: 1.15;
        }

        .doc-card-sub {
          font-size: 0.85rem;
          color: #8fa3b1;
        }

        /* Fields */
        .doc-field {
          margin-bottom: 1.1rem;
        }

        .doc-field label {
          display: block;
          font-size: 0.775rem;
          font-weight: 600;
          color: #2d4a5e;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 0.45rem;
        }

        .doc-input-wrap {
          position: relative;
        }

        .doc-input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #b0c8d4;
          font-size: 0.85rem;
          pointer-events: none;
        }

        .doc-input {
          width: 100%;
          height: 50px;
          border: 1.5px solid #dde9ef;
          border-radius: 12px;
          padding: 0 1rem 0 2.75rem;
          font-size: 0.9rem;
          font-family: 'Outfit', sans-serif;
          color: #0d3b5e;
          background: #f7fafc;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none;
        }

        .doc-input::placeholder { color: #b8cdd6; }

        .doc-input:focus {
          border-color: #0a8c7a;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(10,140,122,0.10);
        }

        .doc-input.pr { padding-right: 3rem; }

        .doc-toggle-pw {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #b0c8d4;
          cursor: pointer;
          font-size: 0.85rem;
          padding: 0;
          transition: color 0.2s;
        }

        .doc-toggle-pw:hover { color: #2d4a5e; }

        .doc-row {
          display: flex;
          margin-bottom: 1.5rem;
        }

        .doc-row a {
          font-size: 0.8rem;
          color: #0a8c7a;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }

        .doc-row a:hover { color: #0d3b5e; }

        /* Button */
        .doc-btn {
          width: 100%;
          height: 52px;
          background: linear-gradient(135deg, #0d3b5e 0%, #0a8c7a 100%);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          font-family: 'Outfit', sans-serif;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: opacity 0.2s, box-shadow 0.2s, transform 0.15s;
          box-shadow: 0 4px 18px rgba(10,140,122,0.25);
        }

        .doc-btn:hover:not(:disabled) {
          opacity: 0.9;
          box-shadow: 0 7px 28px rgba(10,140,122,0.32);
          transform: translateY(-1px);
        }

        .doc-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .doc-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 768px) {
          .doc-panel { display: none; }
          .doc-main { padding: 1.5rem; }
        }
      `}</style>

      <div className="doc-page">
        {/* Left decorative panel */}
        <div className="doc-panel">
          <div className="doc-panel-logo">
            <i className="fas fa-user-md"></i>
          </div>
          <h1 className="doc-panel-title">Doctor Portal</h1>
          <p className="doc-panel-sub">
            Your clinical workspace — appointments, records, and patient care
            all in one place.
          </p>
          <ul className="doc-panel-features">
            <li>
              <i className="fas fa-calendar-check"></i> Manage Appointments
            </li>
            <li>
              <i className="fas fa-file-medical"></i> View Patient Records
            </li>
            <li>
              <i className="fas fa-chart-line"></i> Clinical Analytics
            </li>
          </ul>
        </div>

        {/* Right form */}
        <div className="doc-main">
          <div className="doc-card">
            <div className="doc-card-header">
              <div className="doc-badge">
                <i className="fas fa-stethoscope"></i> Doctor Access
              </div>
              <h2 className="doc-card-title">
                Welcome back,
                <br />
                Doctor
              </h2>
              <p className="doc-card-sub">Sign in to your clinical dashboard</p>
            </div>

            <form onSubmit={handleSubmitClick}>
              <div className="doc-field">
                <label>Email Address</label>
                <div className="doc-input-wrap">
                  <i className="far fa-envelope doc-input-icon"></i>
                  <input
                    type="email"
                    className="doc-input"
                    placeholder="doctor@medicare.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="doc-field">
                <label>Password</label>
                <div className="doc-input-wrap">
                  <i className="fas fa-lock doc-input-icon"></i>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="doc-input pr"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="doc-toggle-pw"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    <i
                      className={`fas fa-${showPassword ? "eye-slash" : "eye"}`}
                    ></i>
                  </button>
                </div>
              </div>

              <div className="doc-row">
                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              <button className="doc-btn" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <div className="doc-spinner"></div> Signing in…
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt"></i> Sign In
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

export default DoctorLogin;
