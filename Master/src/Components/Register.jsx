import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
const Swal = require("sweetalert2");

const Register = () => {
  const navigate = useNavigate();

  const [FullName, setFullName] = React.useState("");
  const [Email, setEmail] = React.useState("");
  const [Password, setPassword] = React.useState("");
  const [Gender, setGender] = React.useState("");
  const [Address, setAddress] = React.useState("");
  const [Number, setNumber] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const HandleSignup = async (e) => {
    e.preventDefault();
    if (!FullName || !Password || !Gender || !Email || !Address || !Number) {
      Swal.fire({
        icon: "warning",
        title: "Please Enter Valid Details",
        showConfirmButton: true,
      });
      return;
    }
    setLoading(true);
    const userData = {
      fullName: FullName,
      email: Email,
      password: Password,
      gender: Gender,
      address: Address,
      number: Number,
    };
    try {
      await registerUser(userData);
      Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        showConfirmButton: false,
        timer: 1500,
      });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setLoading(false);
      Swal.fire({
        icon: "warning",
        title: err.response?.data?.message || "Registration failed",
        showConfirmButton: true,
      });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:wght@600;700&display=swap');

        .reg-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: 'DM Sans', sans-serif;
          background: #f5f8fc;
        }

        /* Hero */
        .reg-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 3.5rem 1rem 5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .reg-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .reg-hero::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 60px;
          background: #f5f8fc;
          clip-path: ellipse(55% 100% at 50% 100%);
        }

        .reg-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.75rem;
          letter-spacing: -0.02em;
          position: relative;
        }

        .reg-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          position: relative;
        }

        .reg-breadcrumb a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .reg-breadcrumb a:hover { color: #ffffff; }
        .reg-breadcrumb a.active { color: #4fc3f7; }
        .reg-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.75rem; }

        /* Card */
        .reg-card-wrap {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 0 1rem 4rem;
          margin-top: -2.5rem;
          position: relative;
          z-index: 2;
        }

        .reg-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 8px 48px rgba(10,37,64,0.10), 0 2px 8px rgba(10,37,64,0.04);
          padding: 2.5rem 2.25rem;
          width: 100%;
          max-width: 500px;
        }

        .reg-card-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .reg-card-icon {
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

        .reg-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #0a2540;
          margin: 0 0 0.3rem;
        }

        .reg-card-sub {
          font-size: 0.85rem;
          color: #7a94aa;
          margin: 0;
        }

        /* Two-column grid */
        .reg-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .reg-grid .full { grid-column: 1 / -1; }

        /* Fields */
        .reg-field { display: flex; flex-direction: column; }

        .reg-field label {
          font-size: 0.78rem;
          font-weight: 600;
          color: #3d5166;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .reg-input-wrap { position: relative; }

        .reg-input-wrap .field-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9eb3c2;
          font-size: 0.82rem;
          pointer-events: none;
        }

        .reg-input {
          width: 100%;
          height: 50px;
          border: 1.5px solid #dde6ef;
          border-radius: 10px;
          padding: 0 1rem 0 2.6rem;
          font-size: 0.875rem;
          font-family: 'DM Sans', sans-serif;
          color: #0a2540;
          background: #f8fafd;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none;
          box-sizing: border-box;
        }

        .reg-input::placeholder { color: #b0c2cf; }

        .reg-input:focus {
          border-color: #4fc3f7;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.12);
        }

        .reg-input.pr-extra { padding-right: 3rem; }

        .reg-textarea {
          width: 100%;
          border: 1.5px solid #dde6ef;
          border-radius: 10px;
          padding: 0.75rem 1rem 0.75rem 2.6rem;
          font-size: 0.875rem;
          font-family: 'DM Sans', sans-serif;
          color: #0a2540;
          background: #f8fafd;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none;
          resize: none;
          box-sizing: border-box;
        }

        .reg-textarea::placeholder { color: #b0c2cf; }

        .reg-textarea:focus {
          border-color: #4fc3f7;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.12);
        }

        .reg-textarea-wrap { position: relative; }

        .reg-textarea-wrap .field-icon {
          position: absolute;
          left: 1rem;
          top: 0.9rem;
          color: #9eb3c2;
          font-size: 0.82rem;
          pointer-events: none;
        }

        .toggle-pw {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #9eb3c2;
          cursor: pointer;
          font-size: 0.82rem;
          padding: 0;
          transition: color 0.2s;
        }

        .toggle-pw:hover { color: #3d5166; }

        /* Gender */
        .gender-group {
          display: flex;
          gap: 0.75rem;
        }

        .gender-option {
          flex: 1;
          position: relative;
        }

        .gender-option input[type="radio"] {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .gender-option label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          height: 50px;
          border: 1.5px solid #dde6ef;
          border-radius: 10px;
          background: #f8fafd;
          color: #7a94aa;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          text-transform: none;
          letter-spacing: 0;
          margin: 0;
        }

        .gender-option input[type="radio"]:checked + label {
          border-color: #4fc3f7;
          background: #e8f4fc;
          color: #0a7bbf;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.12);
        }

        .gender-option label:hover {
          border-color: #b0d8f0;
          background: #f0f8fd;
          color: #3d5166;
        }

        /* Submit */
        .reg-btn {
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
          margin-top: 0.5rem;
        }

        .reg-btn:hover:not(:disabled) {
          opacity: 0.92;
          box-shadow: 0 6px 24px rgba(10,37,64,0.28);
          transform: translateY(-1px);
        }

        .reg-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        .reg-btn .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* Divider */
        .reg-divider {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 1.5rem 0 0;
          color: #c3d0da;
          font-size: 0.78rem;
        }

        .reg-divider::before,
        .reg-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e8eef4;
        }

        .reg-login {
          text-align: center;
          font-size: 0.875rem;
          color: #7a94aa;
          margin-top: 1rem;
        }

        .reg-login a {
          color: #0a7bbf;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
        }

        .reg-login a:hover { color: #0a2540; }

        /* Trust */
        .reg-trust {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 1.75rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e8eef4;
          flex-wrap: wrap;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: #9eb3c2;
        }

        .trust-item i { color: #4fc3f7; font-size: 0.7rem; }

        /* Steps indicator */
        .reg-steps {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1.75rem;
        }

        .step-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #dde6ef;
          transition: background 0.2s, width 0.2s;
        }

        .step-dot.active {
          width: 24px;
          border-radius: 4px;
          background: #4fc3f7;
        }

        @media (max-width: 480px) {
          .reg-grid { grid-template-columns: 1fr; }
          .reg-grid .full { grid-column: 1; }
        }
      `}</style>

      <div className="reg-page">
        {/* Hero */}
        <div className="reg-hero">
          <h1 className="reg-hero-title">Create Account</h1>
          <div className="reg-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/register" className="active">
              Register
            </Link>
          </div>
        </div>

        {/* Card */}
        <div className="reg-card-wrap">
          <div className="reg-card">
            <div className="reg-card-header">
              <div className="reg-card-icon">
                <i className="fas fa-user-plus"></i>
              </div>
              <h2 className="reg-card-title">New Patient Registration</h2>
              <p className="reg-card-sub">
                Join MediCare for a healthier smile
              </p>
            </div>

            <div className="reg-steps">
              <div className="step-dot active"></div>
              <div className="step-dot"></div>
              <div className="step-dot"></div>
            </div>

            <form onSubmit={HandleSignup}>
              <div className="reg-grid">
                {/* Full Name */}
                <div className="reg-field full">
                  <label>Full Name</label>
                  <div className="reg-input-wrap">
                    <i className="fas fa-user field-icon"></i>
                    <input
                      type="text"
                      className="reg-input"
                      placeholder="John Doe"
                      value={FullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="reg-field">
                  <label>Phone Number</label>
                  <div className="reg-input-wrap">
                    <i className="fas fa-phone field-icon"></i>
                    <input
                      type="tel"
                      className="reg-input"
                      placeholder="+91 98xxx xxxxx"
                      value={Number}
                      onChange={(e) => setNumber(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="reg-field">
                  <label>Email Address</label>
                  <div className="reg-input-wrap">
                    <i className="far fa-envelope field-icon"></i>
                    <input
                      type="email"
                      className="reg-input"
                      placeholder="you@example.com"
                      value={Email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="reg-field full">
                  <label>Password</label>
                  <div className="reg-input-wrap">
                    <i className="fas fa-lock field-icon"></i>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="reg-input pr-extra"
                      placeholder="Create a strong password"
                      value={Password}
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

                {/* Gender */}
                <div className="reg-field full">
                  <label>Gender</label>
                  <div className="gender-group">
                    <div className="gender-option">
                      <input
                        type="radio"
                        name="gender"
                        id="male"
                        value="male"
                        onChange={(e) => setGender(e.target.value)}
                      />
                      <label htmlFor="male">
                        <i className="fas fa-mars"></i> Male
                      </label>
                    </div>
                    <div className="gender-option">
                      <input
                        type="radio"
                        name="gender"
                        id="female"
                        value="female"
                        onChange={(e) => setGender(e.target.value)}
                      />
                      <label htmlFor="female">
                        <i className="fas fa-venus"></i> Female
                      </label>
                    </div>
                    <div className="gender-option">
                      <input
                        type="radio"
                        name="gender"
                        id="other"
                        value="other"
                        onChange={(e) => setGender(e.target.value)}
                      />
                      <label htmlFor="other">
                        <i className="fas fa-genderless"></i> Other
                      </label>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="reg-field full">
                  <label>Address</label>
                  <div className="reg-textarea-wrap">
                    <i className="fas fa-map-marker-alt field-icon"></i>
                    <textarea
                      className="reg-textarea"
                      rows="3"
                      placeholder="Your full address"
                      value={Address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <button className="reg-btn" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <div className="spinner"></div> Creating account…
                  </>
                ) : (
                  <>
                    <i className="fas fa-user-plus"></i> Create Account
                  </>
                )}
              </button>

              <div className="reg-divider">already a member?</div>

              <p className="reg-login">
                Already have an account? <Link to="/login">Sign in here</Link>
              </p>
            </form>

            <div className="reg-trust">
              <div className="trust-item">
                <i className="fas fa-shield-alt"></i>
                <span>Secure signup</span>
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

export default Register;
