import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Footer = () => {
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Our Services", to: "/service" },
    { label: "Our Dentists", to: "/team" },
    { label: "Book Appointment", to: "/appointment" },
    { label: "Contact Us", to: "/contact" },
  ];

  const services = [
    "Cosmetic Dentistry",
    "Dental Implants",
    "Teeth Whitening",
    "Dental Bridges",
    "Preventive Care",
    "Pediatric Dentistry",
  ];

  const socials = [
    {
      icon: "fab fa-facebook-f",
      href: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: "fab fa-instagram",
      href: "https://instagram.com",
      label: "Instagram",
    },
    { icon: "fab fa-twitter", href: "https://x.com", label: "Twitter" },
    {
      icon: "fab fa-linkedin-in",
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    { icon: "fab fa-youtube", href: "https://youtube.com", label: "YouTube" },
  ];

  const [subEmail, setSubEmail] = React.useState("");
  const [subStatus, setSubStatus] = React.useState(""); // 'success' | 'error' | ''
  const [subLoading, setSubLoading] = React.useState(false);

  const handleSubscribe = async () => {
    if (!subEmail || !subEmail.includes("@")) {
      setSubStatus("error");
      return;
    }
    setSubLoading(true);
    try {
      await axios.post("/api/newsletter/subscribe", { email: subEmail });
      setSubStatus("success");
      setSubEmail("");
    } catch (err) {
      setSubStatus("error");
    } finally {
      setSubLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:wght@600;700&display=swap');

        .ft {
          font-family: 'DM Sans', sans-serif;
          background: #071829;
          color: rgba(255,255,255,0.55);
        }

        /* ── Top wave ── */
        .ft-wave {
          display: block;
          width: 100%;
          line-height: 0;
          background: #f5f8fc; /* matches page bg above footer */
        }

        .ft-wave svg { display: block; width: 100%; }

        /* ── Main body ── */
        .ft-body {
          padding: 4rem 1.5rem 3rem;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.4fr;
          gap: 3rem;
        }

        /* ── Brand column ── */
        .ft-brand-logo {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          text-decoration: none;
          margin-bottom: 1.25rem;
        }

        .ft-brand-icon {
          width: 42px; height: 42px;
          border-radius: 10px;
          background: #4fc3f7;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0a2540;
          font-size: 1.05rem;
          flex-shrink: 0;
        }

        .ft-brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.01em;
          line-height: 1;
        }

        .ft-brand-tagline {
          font-size: 0.65rem;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.09em;
          text-transform: uppercase;
          display: block;
          font-weight: 500;
        }

        .ft-brand-desc {
          font-size: 0.855rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.48);
          margin-bottom: 1.5rem;
          max-width: 280px;
        }

        /* Contact info */
        .ft-contact-list { list-style: none; padding: 0; margin: 0 0 1.75rem; }

        .ft-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.845rem;
          color: rgba(255,255,255,0.5);
          padding: 0.4rem 0;
        }

        .ft-contact-list li .ci {
          width: 30px; height: 30px;
          border-radius: 7px;
          background: rgba(79,195,247,0.1);
          border: 1px solid rgba(79,195,247,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4fc3f7;
          font-size: 0.72rem;
          flex-shrink: 0;
          margin-top: 0.05rem;
        }

        .ft-contact-list li a {
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          transition: color 0.2s;
        }

        .ft-contact-list li a:hover { color: #4fc3f7; }

        /* Socials */
        .ft-socials {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .ft-social-btn {
          width: 36px; height: 36px;
          border-radius: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.45);
          font-size: 0.78rem;
          text-decoration: none;
          transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s;
        }

        .ft-social-btn:hover {
          background: #4fc3f7;
          color: #0a2540;
          border-color: #4fc3f7;
          transform: translateY(-2px);
        }

        /* ── Column headings ── */
        .ft-col-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.01em;
          margin: 0 0 1.25rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          position: relative;
        }

        .ft-col-title::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 32px;
          height: 2px;
          background: #4fc3f7;
          border-radius: 1px;
        }

        /* ── Link lists ── */
        .ft-link-list { list-style: none; padding: 0; margin: 0; }

        .ft-link-list li { padding: 0.3rem 0; }

        .ft-link-list li a {
          font-size: 0.855rem;
          color: rgba(255,255,255,0.48);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          transition: color 0.2s, gap 0.2s;
        }

        .ft-link-list li a i {
          font-size: 0.6rem;
          color: #4fc3f7;
          transition: transform 0.2s;
        }

        .ft-link-list li a:hover { color: #ffffff; gap: 0.65rem; }
        .ft-link-list li a:hover i { transform: translateX(2px); }

        .ft-spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(10,37,64,0.3);
          border-top-color: #0a2540;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Newsletter ── */
        .ft-newsletter-desc {
          font-size: 0.845rem;
          color: rgba(255,255,255,0.48);
          line-height: 1.65;
          margin-bottom: 1rem;
        }

        .ft-newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .ft-newsletter-input {
          width: 100%;
          height: 44px;
          border: 1.5px solid rgba(255,255,255,0.1);
          border-radius: 9px;
          background: rgba(255,255,255,0.05);
          color: #ffffff;
          font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif;
          padding: 0 1rem;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          box-sizing: border-box;
        }

        .ft-newsletter-input::placeholder { color: rgba(255,255,255,0.25); }
        .ft-newsletter-input:focus { border-color: #4fc3f7; background: rgba(79,195,247,0.05); }

        .ft-newsletter-btn {
          height: 44px;
          background: #4fc3f7;
          color: #0a2540;
          font-weight: 700;
          font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif;
          border: none;
          border-radius: 9px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          transition: background 0.2s, transform 0.15s;
        }

        .ft-newsletter-btn:hover { background: #38b2e8; transform: translateY(-1px); }

        .ft-newsletter-note {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.25);
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .ft-newsletter-note i { color: #4fc3f7; font-size: 0.68rem; }

        /* ── Divider ── */
        .ft-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
          margin: 0;
        }

        /* ── Bottom bar ── */
        .ft-bottom {
          background: #04111d;
          padding: 1.25rem 1.5rem;
        }

        .ft-bottom-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .ft-copy {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.3);
          margin: 0;
        }

        .ft-copy a {
          color: #4fc3f7;
          text-decoration: none;
          font-weight: 600;
          transition: opacity 0.2s;
        }

        .ft-copy a:hover { opacity: 0.8; }

        .ft-bottom-links {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .ft-bottom-links a {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.28);
          text-decoration: none;
          transition: color 0.2s;
        }

        .ft-bottom-links a:hover { color: rgba(255,255,255,0.6); }

        .ft-bottom-links .dot {
          width: 3px; height: 3px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          display: inline-block;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .ft-body { grid-template-columns: 1fr 1fr; gap: 2.5rem; }
        }

        @media (max-width: 600px) {
          .ft-body { grid-template-columns: 1fr; gap: 2rem; padding: 3rem 1.25rem 2rem; }
          .ft-bottom-inner { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
          .ft-bottom-links { flex-wrap: wrap; gap: 1rem; }
        }
      `}</style>

      <footer className="ft">
        {/* Main footer body */}
        <div className="ft-body">
          {/* ── Brand column ── */}
          <div>
            <Link to="/" className="ft-brand-logo">
              <div className="ft-brand-icon">
                <i className="fa fa-tooth"></i>
              </div>
              <div>
                <span className="ft-brand-name">MediCare</span>
                <span className="ft-brand-tagline">Advanced Dentistry</span>
              </div>
            </Link>

            <p className="ft-brand-desc">
              Providing world-class dental care with compassion and precision
              since 2006. Your smile is our passion — and your comfort is our
              promise.
            </p>

            <ul className="ft-contact-list">
              <li>
                <span className="ci">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <span>42 Dental Avenue, Rajkot, Gujarat, India</span>
              </li>
              <li>
                <span className="ci">
                  <i className="fas fa-phone-alt"></i>
                </span>
                <a href="tel:+919887456321">+91 98874 56321</a>
              </li>
              <li>
                <span className="ci">
                  <i className="far fa-envelope"></i>
                </span>
                <a href="mailto:info@medicare.com">info@medicare.com</a>
              </li>
              <li>
                <span className="ci">
                  <i className="far fa-clock"></i>
                </span>
                <span>Mon – Fri: 8:00 am – 9:00 pm</span>
                <span>Saturday: 8:00 am – 7:00 pm</span>
              </li>
            </ul>

            <div className="ft-socials">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="ft-social-btn"
                  aria-label={s.label}
                  target="_blank"
                >
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="ft-col-title">Quick Links</h4>
            <ul className="ft-link-list">
              {quickLinks.map((l, i) => (
                <li key={i}>
                  <Link to={l.to}>
                    <i className="fas fa-chevron-right"></i>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ── */}
          <div>
            <h4 className="ft-col-title">Our Services</h4>
            <ul className="ft-link-list">
              {services.map((s, i) => (
                <li key={i}>
                  <Link to="/service">
                    <i className="fas fa-chevron-right"></i>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Newsletter ── */}
          <div>
            <h4 className="ft-col-title">Stay Updated</h4>
            <p className="ft-newsletter-desc">
              Subscribe for dental health tips, clinic news, and exclusive
              patient offers delivered to your inbox.
            </p>
            <div className="ft-newsletter-form">
              <input
                type="email"
                className="ft-newsletter-input"
                placeholder="Your email address"
                value={subEmail}
                onChange={(e) => {
                  setSubEmail(e.target.value);
                  setSubStatus("");
                }}
              />
              <button
                className="ft-newsletter-btn"
                onClick={handleSubscribe}
                disabled={subLoading}
              >
                {subLoading ? (
                  <>
                    <div className="ft-spinner"></div> Subscribing…
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Subscribe
                  </>
                )}
              </button>

              {/* Feedback messages */}
              {subStatus === "success" && (
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#4ade80",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    margin: 0,
                  }}
                >
                  <i className="fas fa-check-circle"></i> You're subscribed!
                </p>
              )}
              {subStatus === "error" && (
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#f87171",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    margin: 0,
                  }}
                >
                  <i className="fas fa-exclamation-circle"></i> Please enter a
                  valid email.
                </p>
              )}
              <p className="ft-newsletter-note">
                <i className="fas fa-lock"></i>
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        <hr
          className="ft-divider"
          style={{ maxWidth: "1280px", margin: "0 auto" }}
        />

        {/* Bottom bar */}
        <div className="ft-bottom">
          <div className="ft-bottom-inner">
            <p className="ft-copy">
              &copy; {year} <a href="#">MediCare</a>. All rights reserved.
              Designed with <span style={{ color: "#ef4444" }}>♥</span> for
              better smiles.
            </p>
            <div className="ft-bottom-links">
              <a href="#">Privacy Policy</a>
              <span className="dot"></span>
              <a href="#">Terms of Use</a>
              <span className="dot"></span>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
