import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../services/authService";
const Swal = require("sweetalert2");

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  // Password strength
  const getStrength = (pw) => {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };

  const strength = getStrength(password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#3b82f6", "#10b981"][
    strength
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Passwords do not match",
        showConfirmButton: true,
      });
      return;
    }
    if (strength < 2) {
      Swal.fire({
        icon: "warning",
        title: "Please choose a stronger password",
        showConfirmButton: true,
      });
      return;
    }
    setLoading(true);
    try {
      await resetPassword(token, password);
      setDone(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title:
          err.response?.data?.message || "Reset link is invalid or expired.",
        showConfirmButton: true,
      });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:wght@600;700&display=swap');

        .rp-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: 'DM Sans', sans-serif;
          background: #f5f8fc;
        }

        .rp-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 3.5rem 1rem 5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .rp-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .rp-hero::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0; right: 0;
          height: 60px;
          background: #f5f8fc;
          clip-path: ellipse(55% 100% at 50% 100%);
        }

        .rp-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.75rem;
          letter-spacing: -0.02em;
          position: relative;
        }

        .rp-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          position: relative;
        }

        .rp-breadcrumb a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .rp-breadcrumb a:hover { color: #fff; }
        .rp-breadcrumb a.active { color: #4fc3f7; }
        .rp-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.75rem; }

        .rp-card-wrap {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 0 1rem 4rem;
          margin-top: -2.5rem;
          position: relative;
          z-index: 2;
        }

        .rp-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 8px 48px rgba(10,37,64,0.10), 0 2px 8px rgba(10,37,64,0.04);
          padding: 2.5rem 2.25rem;
          width: 100%;
          max-width: 440px;
        }

        .rp-card-header { text-align: center; margin-bottom: 2rem; }

        .rp-card-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4fc3f7;
          font-size: 1.3rem;
          margin: 0 auto 1rem;
          box-shadow: 0 4px 16px rgba(10,37,64,0.2);
        }

        .rp-card-icon.success-icon {
          background: linear-gradient(135deg, #0e7c59, #15a876);
          color: #fff;
          font-size: 1.5rem;
        }

        .rp-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #0a2540;
          margin: 0 0 0.3rem;
        }

        .rp-card-sub {
          font-size: 0.85rem;
          color: #7a94aa;
          margin: 0;
          line-height: 1.5;
        }

        .rp-field { margin-bottom: 1rem; }

        .rp-field label {
          display: block;
          font-size: 0.78rem;
          font-weight: 600;
          color: #3d5166;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-bottom: 0.45rem;
        }

        .rp-input-wrap { position: relative; }

        .rp-input-wrap .field-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9eb3c2;
          font-size: 0.85rem;
          pointer-events: none;
        }

        .rp-input {
          width: 100%;
          height: 52px;
          border: 1.5px solid #dde6ef;
          border-radius: 10px;
          padding: 0 3rem 0 2.75rem;
          font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif;
          color: #0a2540;
          background: #f8fafd;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none;
          box-sizing: border-box;
        }

        .rp-input::placeholder { color: #b0c2cf; }

        .rp-input:focus {
          border-color: #4fc3f7;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.12);
        }

        .rp-input.match { border-color: #10b981; }
        .rp-input.mismatch { border-color: #ef4444; }

        .toggle-pw {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #9eb3c2;
          cursor: pointer;
          font-size: 0.85rem;
          padding: 0;
          transition: color 0.2s;
        }

        .toggle-pw:hover { color: #3d5166; }

        /* Strength bar */
        .strength-bar-wrap {
          margin-top: 0.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .strength-bars {
          display: flex;
          gap: 4px;
        }

        .strength-seg {
          flex: 1;
          height: 4px;
          border-radius: 2px;
          background: #e8eef4;
          transition: background 0.3s;
        }

        .strength-label {
          font-size: 0.75rem;
          font-weight: 600;
          transition: color 0.3s;
        }

        /* Match hint */
        .match-hint {
          font-size: 0.75rem;
          margin-top: 0.35rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        /* Requirements */
        .pw-reqs {
          background: #f8fafd;
          border-radius: 10px;
          padding: 0.85rem 1rem;
          margin-bottom: 1rem;
        }

        .pw-req {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.78rem;
          color: #9eb3c2;
          padding: 0.2rem 0;
          transition: color 0.2s;
        }

        .pw-req.met { color: #10b981; }
        .pw-req i { font-size: 0.7rem; width: 12px; }

        .rp-btn {
          width: 100%;
          height: 52px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          font-size: 0.95rem;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: opacity 0.2s, box-shadow 0.2s, transform 0.15s;
          box-shadow: 0 4px 16px rgba(10,37,64,0.2);
          margin-top: 1.25rem;
        }

        .rp-btn:hover:not(:disabled) {
          opacity: 0.92;
          box-shadow: 0 6px 24px rgba(10,37,64,0.28);
          transform: translateY(-1px);
        }

        .rp-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        .rp-btn .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* Success */
        .rp-success {
          text-align: center;
        }

        .rp-success-msg {
          background: #f0faf6;
          border: 1.5px solid #b7e8d5;
          border-radius: 12px;
          padding: 1.1rem 1.25rem;
          font-size: 0.875rem;
          color: #0e5c43;
          line-height: 1.55;
          margin-bottom: 1.5rem;
        }

        .rp-redirect-note {
          font-size: 0.8rem;
          color: #9eb3c2;
          margin-bottom: 1rem;
        }

        .rp-back {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          margin-top: 1.25rem;
          font-size: 0.875rem;
          color: #7a94aa;
          text-decoration: none;
          transition: color 0.2s;
        }

        .rp-back:hover { color: #0a2540; }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: #9eb3c2;
        }

        .trust-item i { color: #4fc3f7; font-size: 0.7rem; }

        .rp-trust {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 1.75rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e8eef4;
        }
      `}</style>

      <div className="rp-page">
        <div className="rp-hero">
          <h1 className="rp-hero-title">New Password</h1>
          <div className="rp-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/login">Login</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="#" className="active">
              Reset Password
            </Link>
          </div>
        </div>

        <div className="rp-card-wrap">
          <div className="rp-card">
            {!done ? (
              <>
                <div className="rp-card-header">
                  <div className="rp-card-icon">
                    <i className="fas fa-lock-open"></i>
                  </div>
                  <h2 className="rp-card-title">Set New Password</h2>
                  <p className="rp-card-sub">
                    Choose a strong password to secure your MediCare account.
                  </p>
                </div>

                {/* Requirements checklist */}
                <div className="pw-reqs">
                  {[
                    {
                      label: "At least 8 characters",
                      met: password.length >= 8,
                    },
                    {
                      label: "One uppercase letter",
                      met: /[A-Z]/.test(password),
                    },
                    { label: "One number", met: /[0-9]/.test(password) },
                    {
                      label: "One special character",
                      met: /[^A-Za-z0-9]/.test(password),
                    },
                  ].map((r, i) => (
                    <div key={i} className={`pw-req${r.met ? " met" : ""}`}>
                      <i
                        className={`fas fa-${r.met ? "check-circle" : "circle"}`}
                      ></i>
                      {r.label}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="rp-field">
                    <label>New Password</label>
                    <div className="rp-input-wrap">
                      <i className="fas fa-lock field-icon"></i>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="rp-input"
                        placeholder="Create new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="toggle-pw"
                        onClick={() => setShowPassword(!showPassword)}
                        tabIndex={-1}
                      >
                        <i
                          className={`fas fa-${showPassword ? "eye-slash" : "eye"}`}
                        ></i>
                      </button>
                    </div>
                    {password && (
                      <div className="strength-bar-wrap">
                        <div className="strength-bars">
                          {[1, 2, 3, 4].map((n) => (
                            <div
                              key={n}
                              className="strength-seg"
                              style={{
                                background:
                                  n <= strength ? strengthColor : "#e8eef4",
                              }}
                            />
                          ))}
                        </div>
                        <span
                          className="strength-label"
                          style={{ color: strengthColor }}
                        >
                          {strengthLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="rp-field">
                    <label>Confirm New Password</label>
                    <div className="rp-input-wrap">
                      <i className="fas fa-lock field-icon"></i>
                      <input
                        type={showConfirm ? "text" : "password"}
                        className={`rp-input${confirmPassword ? (password === confirmPassword ? " match" : " mismatch") : ""}`}
                        placeholder="Repeat your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="toggle-pw"
                        onClick={() => setShowConfirm(!showConfirm)}
                        tabIndex={-1}
                      >
                        <i
                          className={`fas fa-${showConfirm ? "eye-slash" : "eye"}`}
                        ></i>
                      </button>
                    </div>
                    {confirmPassword && (
                      <p
                        className="match-hint"
                        style={{
                          color:
                            password === confirmPassword
                              ? "#10b981"
                              : "#ef4444",
                        }}
                      >
                        <i
                          className={`fas fa-${password === confirmPassword ? "check-circle" : "times-circle"}`}
                        ></i>
                        {password === confirmPassword
                          ? "Passwords match"
                          : "Passwords do not match"}
                      </p>
                    )}
                  </div>

                  <button className="rp-btn" type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <div className="spinner"></div> Updating password…
                      </>
                    ) : (
                      <>
                        <i className="fas fa-check-circle"></i> Update Password
                      </>
                    )}
                  </button>
                </form>

                <Link to="/login" className="rp-back">
                  <i className="fas fa-arrow-left"></i> Back to Sign In
                </Link>
              </>
            ) : (
              <div className="rp-success">
                <div className="rp-card-header">
                  <div className="rp-card-icon success-icon">
                    <i className="fas fa-check"></i>
                  </div>
                  <h2 className="rp-card-title">Password Updated!</h2>
                  <p className="rp-card-sub">
                    Your password has been reset successfully.
                  </p>
                </div>
                <div className="rp-success-msg">
                  You can now sign in with your new password. All other sessions
                  have been logged out for your security.
                </div>
                <p className="rp-redirect-note">
                  <i className="fas fa-spinner fa-spin me-1"></i>
                  Redirecting you to login in 3 seconds…
                </p>
                <Link
                  to="/login"
                  className="rp-btn"
                  style={{ textDecoration: "none", marginTop: 0 }}
                >
                  <i className="fas fa-sign-in-alt"></i> Go to Sign In now
                </Link>
              </div>
            )}

            <div className="rp-trust">
              <div className="trust-item">
                <i className="fas fa-shield-alt"></i>
                <span>Secure reset</span>
              </div>
              <div className="trust-item">
                <i className="fas fa-lock"></i>
                <span>Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
