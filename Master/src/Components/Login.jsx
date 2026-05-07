import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
const Swal = require("sweetalert2");

const Login = () => {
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

      // ✅ Only allow patients (admin === "0")
      if (response.admin !== "0") {
        setLoading(false);
        Swal.fire({
          icon: "error",
          title: "Access Denied",
          text:
            response.admin === "1"
              ? "Please use the Doctor Login portal to access your account."
              : "Please use the Admin Login portal to access your account.",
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
        title: "Login Successful!",
        showConfirmButton: false,
        timer: 1500,
      });
      setTimeout(() => navigate("/"), 1500);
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
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:wght@600;700&display=swap');

        .login-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: 'DM Sans', sans-serif;
          background: #f5f8fc;
        }

        /* Hero Banner */
        .login-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 3.5rem 1rem 5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .login-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .login-hero::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 60px;
          background: #f5f8fc;
          clip-path: ellipse(55% 100% at 50% 100%);
        }

        .login-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.75rem;
          letter-spacing: -0.02em;
          position: relative;
        }

        .login-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          position: relative;
        }

        .login-breadcrumb a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .login-breadcrumb a:hover { color: #ffffff; }

        .login-breadcrumb a.active { color: #4fc3f7; }

        .login-breadcrumb .sep {
          color: rgba(255,255,255,0.3);
          font-size: 0.75rem;
        }

        /* Card */
        .login-card-wrap {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 0 1rem 4rem;
          margin-top: -2.5rem;
          position: relative;
          z-index: 2;
        }

        .login-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 8px 48px rgba(10,37,64,0.10), 0 2px 8px rgba(10,37,64,0.04);
          padding: 2.5rem 2.25rem;
          width: 100%;
          max-width: 440px;
        }

        .login-card-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-card-icon {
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

        .login-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #0a2540;
          margin: 0 0 0.3rem;
        }

        .login-card-sub {
          font-size: 0.85rem;
          color: #7a94aa;
          margin: 0;
        }

        /* Patient badge */
        .login-patient-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #e8f4fd;
          color: #1a6fa8;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 0.3rem 0.75rem;
          border-radius: 50px;
          margin-bottom: 0.75rem;
        }

        /* Form fields */
        .login-field {
          margin-bottom: 1rem;
        }

        .login-field label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: #3d5166;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-bottom: 0.45rem;
        }

        .login-input-wrap {
          position: relative;
        }

        .login-input-wrap .field-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9eb3c2;
          font-size: 0.85rem;
          pointer-events: none;
        }

        .login-input {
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

        .login-input::placeholder { color: #b0c2cf; }

        .login-input:focus {
          border-color: #4fc3f7;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.12);
        }

        .login-input.pr-extra { padding-right: 3rem; }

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

        /* Forgot */
        .login-forgot {
          margin-bottom: 1.5rem;
        }

        .login-forgot a {
          font-size: 0.8rem;
          color: #4fc3f7;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .login-forgot a:hover { color: #0a7bbf; }

        /* Submit */
        .login-btn {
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
        }

        .login-btn:hover:not(:disabled) {
          opacity: 0.92;
          box-shadow: 0 6px 24px rgba(10,37,64,0.28);
          transform: translateY(-1px);
        }

        .login-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .login-btn .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* Divider */
        .login-divider {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 1.5rem 0;
          color: #c3d0da;
          font-size: 0.78rem;
        }

        .login-divider::before,
        .login-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e8eef4;
        }

        /* Register link */
        .login-register {
          text-align: center;
          font-size: 0.875rem;
          color: #7a94aa;
        }

        .login-register a {
          color: #0a7bbf;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
        }

        .login-register a:hover { color: #0a2540; }

        /* Trust badges */
        .login-trust {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 1.75rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e8eef4;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: #9eb3c2;
        }

        .trust-item i {
          color: #4fc3f7;
          font-size: 0.7rem;
        }
      `}</style>

      <div className="login-page">
        {/* Hero */}
        <div className="login-hero">
          <h1 className="login-hero-title">Welcome Back</h1>
          <div className="login-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/login" className="active">
              Login
            </Link>
          </div>
        </div>

        {/* Card */}
        <div className="login-card-wrap">
          <div className="login-card">
            <div className="login-card-header">
              <div className="login-card-icon">
                <i className="fa fa-tooth"></i>
              </div>
              {/* ✅ Patient badge makes it clear this is for patients */}
              <div className="login-patient-badge">
                <i className="fas fa-user"></i> Patient Portal
              </div>
              <h2 className="login-card-title">Sign In</h2>
              <p className="login-card-sub">
                Access your MediCare patient account
              </p>
            </div>

            <form onSubmit={handleSubmitClick}>
              {/* Email */}
              <div className="login-field">
                <label>Email Address</label>
                <div className="login-input-wrap">
                  <i className="far fa-envelope field-icon"></i>
                  <input
                    type="email"
                    className="login-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-field">
                <label>Password</label>
                <div className="login-input-wrap">
                  <i className="fas fa-lock field-icon"></i>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="login-input pr-extra"
                    placeholder="Enter your password"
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
              </div>

              {/* Forgot */}
              <div className="login-forgot">
                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              {/* Submit */}
              <button className="login-btn" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <div className="spinner"></div> Signing in…
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt"></i> Sign In
                  </>
                )}
              </button>

              <div className="login-divider">or</div>

              <p className="login-register">
                Don't have an account?{" "}
                <Link to="/register">Create one free</Link>
              </p>
            </form>

            {/* Trust badges */}
            <div className="login-trust">
              <div className="trust-item">
                <i className="fas fa-shield-alt"></i>
                <span>Secure login</span>
              </div>
              <div className="trust-item">
                <i className="fas fa-lock"></i>
                <span>Encrypted data</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
