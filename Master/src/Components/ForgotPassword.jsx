import React from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../services/authService";
const Swal = require("sweetalert2");

const ForgotPassword = () => {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      setLoading(false);
      Swal.fire({
        icon: "warning",
        title:
          err.response?.data?.message ||
          "Something went wrong. Please try again.",
        showConfirmButton: true,
      });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:wght@600;700&display=swap');

        .fp-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: 'DM Sans', sans-serif;
          background: #f5f8fc;
        }

        .fp-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 3.5rem 1rem 5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .fp-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .fp-hero::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0; right: 0;
          height: 60px;
          background: #f5f8fc;
          clip-path: ellipse(55% 100% at 50% 100%);
        }

        .fp-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.75rem;
          letter-spacing: -0.02em;
          position: relative;
        }

        .fp-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          position: relative;
        }

        .fp-breadcrumb a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .fp-breadcrumb a:hover { color: #ffffff; }
        .fp-breadcrumb a.active { color: #4fc3f7; }
        .fp-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.75rem; }

        .fp-card-wrap {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 0 1rem 4rem;
          margin-top: -2.5rem;
          position: relative;
          z-index: 2;
        }

        .fp-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 8px 48px rgba(10,37,64,0.10), 0 2px 8px rgba(10,37,64,0.04);
          padding: 2.5rem 2.25rem;
          width: 100%;
          max-width: 440px;
        }

        .fp-card-header { text-align: center; margin-bottom: 2rem; }

        .fp-card-icon {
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

        .fp-card-icon.success-icon {
          background: linear-gradient(135deg, #0e7c59, #15a876);
          color: #ffffff;
        }

        .fp-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #0a2540;
          margin: 0 0 0.3rem;
        }

        .fp-card-sub {
          font-size: 0.85rem;
          color: #7a94aa;
          margin: 0;
          line-height: 1.5;
        }

        .fp-field { margin-bottom: 1rem; }

        .fp-field label {
          display: block;
          font-size: 0.78rem;
          font-weight: 600;
          color: #3d5166;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-bottom: 0.45rem;
        }

        .fp-input-wrap { position: relative; }

        .fp-input-wrap .field-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9eb3c2;
          font-size: 0.85rem;
          pointer-events: none;
        }

        .fp-input {
          width: 100%;
          height: 52px;
          border: 1.5px solid #dde6ef;
          border-radius: 10px;
          padding: 0 1rem 0 2.75rem;
          font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif;
          color: #0a2540;
          background: #f8fafd;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none;
          box-sizing: border-box;
        }

        .fp-input::placeholder { color: #b0c2cf; }

        .fp-input:focus {
          border-color: #4fc3f7;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.12);
        }

        .fp-hint {
          font-size: 0.78rem;
          color: #9eb3c2;
          margin-top: 0.4rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .fp-btn {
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
          margin-top: 1.5rem;
        }

        .fp-btn:hover:not(:disabled) {
          opacity: 0.92;
          box-shadow: 0 6px 24px rgba(10,37,64,0.28);
          transform: translateY(-1px);
        }

        .fp-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        .fp-btn .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .fp-back {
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

        .fp-back:hover { color: #0a2540; }

        /* Success state */
        .fp-success-box {
          background: #f0faf6;
          border: 1.5px solid #b7e8d5;
          border-radius: 12px;
          padding: 1.25rem 1.25rem 1.25rem 1rem;
          display: flex;
          gap: 0.85rem;
          margin-bottom: 1.5rem;
          align-items: flex-start;
        }

        .fp-success-box i {
          color: #0e7c59;
          font-size: 1rem;
          margin-top: 0.1rem;
          flex-shrink: 0;
        }

        .fp-success-box p {
          margin: 0;
          font-size: 0.875rem;
          color: #0e5c43;
          line-height: 1.55;
        }

        .fp-success-box strong { color: #0a2540; }

        .fp-steps {
          background: #f8fafd;
          border-radius: 10px;
          padding: 1rem 1.25rem;
          margin-bottom: 1.5rem;
        }

        .fp-step {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.45rem 0;
        }

        .fp-step + .fp-step {
          border-top: 1px solid #e8eef4;
        }

        .fp-step-num {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #0a2540;
          color: #fff;
          font-size: 0.7rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 0.05rem;
        }

        .fp-step-text {
          font-size: 0.82rem;
          color: #3d5166;
          line-height: 1.45;
        }

        .fp-divider {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 1.25rem 0;
          color: #c3d0da;
          font-size: 0.78rem;
        }

        .fp-divider::before, .fp-divider::after {
          content: ''; flex: 1; height: 1px; background: #e8eef4;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: #9eb3c2;
        }

        .trust-item i { color: #4fc3f7; font-size: 0.7rem; }

        .fp-trust {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 1.75rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e8eef4;
        }
      `}</style>

      <div className="fp-page">
        <div className="fp-hero">
          <h1 className="fp-hero-title">Reset Password</h1>
          <div className="fp-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/login">Login</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/forgot-password" className="active">
              Forgot Password
            </Link>
          </div>
        </div>

        <div className="fp-card-wrap">
          <div className="fp-card">
            {!sent ? (
              <>
                <div className="fp-card-header">
                  <div className="fp-card-icon">
                    <i className="fas fa-key"></i>
                  </div>
                  <h2 className="fp-card-title">Forgot Password?</h2>
                  <p className="fp-card-sub">
                    No worries — enter your email and we'll send you a secure
                    reset link.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="fp-field">
                    <label>Registered Email Address</label>
                    <div className="fp-input-wrap">
                      <i className="far fa-envelope field-icon"></i>
                      <input
                        type="email"
                        className="fp-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <p className="fp-hint">
                      <i className="fas fa-info-circle"></i>
                      Use the email address linked to your MediCare account.
                    </p>
                  </div>

                  <button className="fp-btn" type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <div className="spinner"></div> Sending link…
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i> Send Reset Link
                      </>
                    )}
                  </button>
                </form>

                <Link to="/login" className="fp-back">
                  <i className="fas fa-arrow-left"></i> Back to Sign In
                </Link>
              </>
            ) : (
              <>
                <div className="fp-card-header">
                  <div className="fp-card-icon success-icon">
                    <i className="fas fa-envelope-open-text"></i>
                  </div>
                  <h2 className="fp-card-title">Check Your Inbox</h2>
                  <p className="fp-card-sub">
                    We've sent a reset link to <strong>{email}</strong>
                  </p>
                </div>

                <div className="fp-success-box">
                  <i className="fas fa-check-circle"></i>
                  <p>
                    A password reset email is on its way. The link will expire
                    in <strong>15 minutes</strong> for security.
                  </p>
                </div>

                <div className="fp-steps">
                  <div className="fp-step">
                    <div className="fp-step-num">1</div>
                    <p className="fp-step-text">
                      Open the email from <strong>MediCare</strong> in your
                      inbox (check spam too).
                    </p>
                  </div>
                  <div className="fp-step">
                    <div className="fp-step-num">2</div>
                    <p className="fp-step-text">
                      Click <strong>"Reset my password"</strong> in the email.
                    </p>
                  </div>
                  <div className="fp-step">
                    <div className="fp-step-num">3</div>
                    <p className="fp-step-text">
                      Choose a new strong password and you're all set.
                    </p>
                  </div>
                </div>

                <div className="fp-divider">didn't receive it?</div>

                <button
                  className="fp-btn"
                  style={{ marginTop: 0 }}
                  onClick={() => {
                    setSent(false);
                    setLoading(false);
                  }}
                >
                  <i className="fas fa-redo"></i> Try a different email
                </button>

                <Link to="/login" className="fp-back">
                  <i className="fas fa-arrow-left"></i> Back to Sign In
                </Link>
              </>
            )}

            <div className="fp-trust">
              <div className="trust-item">
                <i className="fas fa-shield-alt"></i>
                <span>Secure reset</span>
              </div>
              <div className="trust-item">
                <i className="fas fa-clock"></i>
                <span>Expires in 15 min</span>
              </div>
              <div className="trust-item">
                <i className="fas fa-lock"></i>
                <span>Encrypted link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
