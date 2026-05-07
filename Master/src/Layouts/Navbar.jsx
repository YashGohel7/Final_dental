import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const updateAuthState = () => {
      const admin = localStorage.getItem("admin");
      const id = localStorage.getItem("id");
      setUserRole(admin);
      setIsLoggedIn(!!id);
    };
    updateAuthState();
    window.addEventListener("storage", updateAuthState);
    window.addEventListener("authChange", updateAuthState);
    return () => {
      window.removeEventListener("storage", updateAuthState);
      window.removeEventListener("authChange", updateAuthState);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserRole(null);
    window.location.assign("/");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600&family=Cormorant+Garamond:wght@600;700&display=swap');

        .dc-navbar {
          font-family: 'DM Sans', sans-serif;
          background: #ffffff;
          border-bottom: 1px solid #e8eef4;
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .dc-navbar.scrolled {
          box-shadow: 0 4px 24px rgba(10,37,64,0.08);
          border-color: transparent;
        }

        .dc-navbar-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        /* Brand */
        .dc-brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          flex-shrink: 0;
        }

        .dc-brand-icon {
          width: 40px;
          height: 40px;
          background: #0a2540;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4fc3f7;
          font-size: 1rem;
        }

        .dc-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .dc-brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #0a2540;
          letter-spacing: -0.01em;
        }

        .dc-brand-tagline {
          font-size: 0.65rem;
          color: #7a94aa;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-weight: 500;
        }

        /* Nav links */
        .dc-nav {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          list-style: none;
          margin: 0;
          padding: 0;
          margin-right: 1rem;
        }

        .dc-nav-link {
          padding: 0.45rem 0.85rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #3d5166;
          text-decoration: none;
          border-radius: 7px;
          transition: color 0.2s, background 0.2s;
          position: relative;
          white-space: nowrap;
        }

        .dc-nav-link:hover {
          color: #0a2540;
          background: #f0f5fb;
        }

        .dc-nav-link.active {
          color: #0a7bbf;
          background: #e8f4fc;
        }

        /* Dropdown */
        .dc-dropdown {
          position: relative;
        }

        .dc-dropdown-toggle {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          cursor: pointer;
        }

        .dc-dropdown-toggle .chevron {
          font-size: 0.65rem;
          color: #7a94aa;
          transition: transform 0.2s;
        }

        .dc-dropdown:hover .chevron {
          transform: rotate(180deg);
        }

        .dc-dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: #ffffff;
          border: 1px solid #e8eef4;
          border-radius: 12px;
          box-shadow: 0 16px 48px rgba(10,37,64,0.12);
          min-width: 220px;
          padding: 0.5rem;
          opacity: 0;
          visibility: hidden;
          transform: translateX(-50%) translateY(-4px);
          transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
          z-index: 100;
        }

        .dc-dropdown:hover .dc-dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }

        .dc-dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.55rem 0.85rem;
          border-radius: 8px;
          font-size: 0.85rem;
          color: #3d5166;
          text-decoration: none;
          font-weight: 500;
          transition: background 0.15s, color 0.15s;
          background: none;
          border: none;
          width: 100%;
          cursor: pointer;
          text-align: left;
        }

        .dc-dropdown-item:hover {
          background: #f0f5fb;
          color: #0a2540;
        }

        .dc-dropdown-item i {
          width: 16px;
          color: #4fc3f7;
          font-size: 0.8rem;
          flex-shrink: 0;
        }

        .dc-dropdown-divider {
          height: 1px;
          background: #e8eef4;
          margin: 0.4rem 0.5rem;
        }

        .dc-dropdown-section-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #9eb3c2;
          padding: 0.4rem 0.85rem 0.2rem;
        }

        /* Right side */
        .dc-nav-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        /* CTA Button */
        .dc-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1.2rem;
          border-radius: 8px;
          font-size: 0.855rem;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .dc-btn-primary {
          background: #0a2540;
          color: #ffffff;
        }

        .dc-btn-primary:hover {
          background: #0d3260;
          color: #fff;
          box-shadow: 0 4px 16px rgba(10,37,64,0.22);
        }

        .dc-btn-success {
          background: #0e7c59;
          color: #ffffff;
        }

        .dc-btn-success:hover {
          background: #0a6347;
          color: #fff;
          box-shadow: 0 4px 16px rgba(14,124,89,0.25);
        }

        .dc-btn-warning {
          background: #f59e0b;
          color: #0a2540;
        }

        .dc-btn-warning:hover {
          background: #d97706;
          color: #0a2540;
          box-shadow: 0 4px 16px rgba(245,158,11,0.3);
        }

        .dc-btn i {
          font-size: 0.8rem;
        }

        /* Mobile toggle */
        .dc-toggler {
          display: none;
          background: none;
          border: 1px solid #dde6ef;
          border-radius: 8px;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          color: #3d5166;
          font-size: 1rem;
          cursor: pointer;
        }

        @media (max-width: 991px) {
          .dc-toggler { display: flex; }

          .dc-nav-wrapper {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-bottom: 1px solid #e8eef4;
            box-shadow: 0 8px 24px rgba(10,37,64,0.08);
            padding: 1rem 1.5rem 1.5rem;
            flex-direction: column;
            gap: 0.25rem;
          }

          .dc-nav-wrapper.open { display: flex; }
          .dc-nav { flex-direction: column; align-items: stretch; width: 100%; gap: 0.1rem; }
          .dc-nav-link { padding: 0.6rem 0.85rem; }
          .dc-dropdown-menu { position: static; opacity: 1; visibility: visible; transform: none; box-shadow: none; border: 1px solid #e8eef4; margin-top: 0.25rem; }
          .dc-nav-right { flex-direction: column; align-items: stretch; padding-top: 0.75rem; border-top: 1px solid #e8eef4; margin-top: 0.5rem; }
          .dc-btn { justify-content: center; }
          .dc-navbar-inner { position: relative; }
        }
      `}</style>

      <nav className={`dc-navbar${scrolled ? " scrolled" : ""}`}>
        <div className="dc-navbar-inner">
          {/* Brand */}
          <Link to="/" className="dc-brand">
            <div className="dc-brand-icon">
              <i className="fa fa-tooth"></i>
            </div>
            <div className="dc-brand-text">
              <span className="dc-brand-name">MediCare</span>
              <span className="dc-brand-tagline">Advanced Dentistry</span>
            </div>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="dc-toggler"
            onClick={() => {
              const w = document.querySelector(".dc-nav-wrapper");
              w.classList.toggle("open");
            }}
          >
            <i className="fas fa-bars"></i>
          </button>

          <div className="dc-nav-wrapper" style={{ display: "flex" }}>
            {/* Nav Links */}
            <ul className="dc-nav">
              <li>
                <Link
                  to="/"
                  className={`dc-nav-link${isActive("/") ? " active" : ""}`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className={`dc-nav-link${isActive("/about") ? " active" : ""}`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/service"
                  className={`dc-nav-link${isActive("/service") ? " active" : ""}`}
                >
                  Services
                </Link>
              </li>

              {/* Dashboard Dropdown */}
              <li className="dc-dropdown">
                <span className="dc-nav-link dc-dropdown-toggle">
                  Dashboard <i className="fas fa-chevron-down chevron"></i>
                </span>
                <div className="dc-dropdown-menu">
                  {(!isLoggedIn || userRole === "0") && (
                    <Link to="/team" className="dc-dropdown-item">
                      <i className="fas fa-user-md"></i> Our Dentists
                    </Link>
                  )}

                  {userRole === "2" && (
                    <>
                      <div className="dc-dropdown-section-label">Admin</div>
                      <Link to="/admin/dashboard" className="dc-dropdown-item">
                        <i className="fas fa-tachometer-alt"></i> Admin
                        Dashboard
                      </Link>
                      <Link
                        to="/admin/appointments"
                        className="dc-dropdown-item"
                      >
                        <i className="fas fa-calendar-check"></i> Manage
                        Appointments
                      </Link>
                      <Link to="/admin/doctors" className="dc-dropdown-item">
                        <i className="fas fa-user-md"></i> Manage Doctors
                      </Link>
                    </>
                  )}

                  {userRole === "1" && (
                    <>
                      <div className="dc-dropdown-section-label">Doctor</div>

                      <Link to="/doctor/dashboard" className="dc-dropdown-item">
                        <i className="fas fa-tachometer-alt"></i> Doctor
                        Dashboard
                      </Link>

                      <Link to="/doctor/schedule" className="dc-dropdown-item">
                        <i className="fas fa-calendar-alt"></i> My Schedule
                      </Link>

                      <Link to="/doctor/patients" className="dc-dropdown-item">
                        <i className="fas fa-users"></i> My Patients
                      </Link>
                    </>
                  )}

                  {isLoggedIn && userRole === "0" && (
                    <Link to="/resentappointment" className="dc-dropdown-item">
                      <i className="fas fa-history"></i> My Appointments
                    </Link>
                  )}

                  {isLoggedIn && (
                    <Link to="/profile" className="dc-dropdown-item">
                      <i className="fas fa-user"></i> Profile
                    </Link>
                  )}

                  <div className="dc-dropdown-divider"></div>

                  {!isLoggedIn ? (
                    <Link to="/login" className="dc-dropdown-item">
                      <i className="fas fa-sign-in-alt"></i> Login
                    </Link>
                  ) : (
                    <button onClick={logout} className="dc-dropdown-item">
                      <i className="fas fa-sign-out-alt"></i> Logout
                    </button>
                  )}
                </div>
              </li>

              {userRole !== "1" && (
                <li>
                  <Link
                    to="/contact"
                    className={`dc-nav-link${isActive("/contact") ? " active" : ""}`}
                  >
                    Contact
                  </Link>
                </li>
              )}
            </ul>

            {/* Right Side CTAs */}
            <div className="dc-nav-right">
              {userRole === "0" && (
                <Link to="/appointment" className="dc-btn dc-btn-primary">
                  <i className="fas fa-calendar-plus"></i> Book Appointment
                </Link>
              )}
              {userRole === "1" && (
                <Link to="/doctor/dashboard" className="dc-btn dc-btn-success">
                  <i className="fas fa-stethoscope"></i> Doctor Panel
                </Link>
              )}
              {userRole === "2" && (
                <Link to="/admin/dashboard" className="dc-btn dc-btn-warning">
                  <i className="fas fa-cogs"></i> Admin Panel
                </Link>
              )}
              {!isLoggedIn && (
                <Link to="/login" className="dc-btn dc-btn-primary">
                  <i className="fas fa-sign-in-alt"></i> Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
