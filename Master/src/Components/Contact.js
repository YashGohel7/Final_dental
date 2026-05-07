import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        formData,
      );
      if (response.data) {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "We'll get back to you within 24 hours.",
          showConfirmButton: false,
          timer: 2000,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: error.response?.data?.message || "Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Our Location",
      lines: ["42 Dental Avenue", "Rajkot, Gujarat 360001, India"],
      link: null,
    },
    {
      icon: "fas fa-phone-alt",
      title: "Phone Number",
      lines: ["+91 98874 56321", "+91 98874 56322"],
      link: "tel:+919887456321",
    },
    {
      icon: "far fa-envelope",
      title: "Email Address",
      lines: ["info@medicare.com", "support@medicare.com"],
      link: "mailto:info@medicare.com",
    },
    {
      icon: "far fa-clock",
      title: "Working Hours",
      lines: [
        "Mon – Fri: 8:00 am – 9:00 pm",
        "Saturday: 8:00 am - 7:00 pm",
        "Sunday: Closed",
      ],
      link: null,
    },
  ];

  const faqs = [
    {
      q: "Do I need an appointment?",
      a: "Walk-ins are welcome for emergencies, but we recommend booking in advance for routine care to minimise waiting time.",
    },
    {
      q: "Is parking available?",
      a: "Yes, we have free covered parking for up to 20 vehicles directly adjacent to the clinic entrance.",
    },
    {
      q: "Do you accept insurance?",
      a: "We work with all major dental insurance providers. Contact us with your plan details and we'll confirm coverage before your visit.",
    },
    {
      q: "How quickly will you respond?",
      a: "We respond to all enquiries within 24 hours. For urgent dental issues, please call us directly.",
    },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .ct { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ct-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; text-align: center;
          position: relative; overflow: hidden;
        }
        .ct-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .ct-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .ct-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 1rem; position: relative;
        }
        .ct-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem); font-weight: 700;
          color: #fff; margin: 0 0 1rem; letter-spacing: -0.02em; position: relative;
        }
        .ct-breadcrumb { display: flex; align-items: center; justify-content: center; gap: 0.5rem; position: relative; }
        .ct-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ct-breadcrumb a:hover { color: #fff; }
        .ct-breadcrumb a.active { color: var(--sky); }
        .ct-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Info cards ── */
        .ct-cards-section { background: var(--cream); padding: 4.5rem 1.5rem 3rem; }
        .ct-cards-inner { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }

        .ct-card {
          background: #fff; border: 1px solid var(--border);
          border-radius: 16px; padding: 1.75rem 1.5rem;
          display: flex; align-items: flex-start; gap: 1rem;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .ct-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(10,37,64,0.08); }

        .ct-card-icon {
          width: 48px; height: 48px; border-radius: 12px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 1rem; flex-shrink: 0;
          box-shadow: 0 4px 14px rgba(10,37,64,0.18);
        }

        .ct-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem; font-weight: 700; color: var(--navy); margin: 0 0 0.4rem;
        }
        .ct-card-line { font-size: 0.835rem; color: var(--muted); line-height: 1.6; margin: 0; }
        .ct-card-link { text-decoration: none; color: inherit; display: block; }
        .ct-card-link:hover .ct-card-line { color: var(--sky-dark); }

        /* ── Main section ── */
        .ct-main { background: var(--cream); padding: 2rem 1.5rem 6rem; }
        .ct-main-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1.1fr; gap: 3.5rem; align-items: start;
        }

        /* Left info panel */
        .ct-info-panel { background: var(--navy); border-radius: 20px; padding: 2.5rem; }

        .ct-eyebrow {
          font-size: 0.74rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--sky);
          display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.85rem;
        }
        .ct-eyebrow::before { content: ''; width: 24px; height: 2px; background: var(--sky); border-radius: 1px; }

        .ct-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.9rem; font-weight: 700; color: #fff;
          line-height: 1.2; margin: 0 0 1rem; letter-spacing: -0.01em;
        }
        .ct-panel-desc { font-size: 0.875rem; color: rgba(255,255,255,0.55); line-height: 1.75; margin-bottom: 2rem; }

        /* Map placeholder */
        .ct-map {
          border-radius: 12px; overflow: hidden; margin-bottom: 2rem;
          border: 1px solid rgba(255,255,255,0.08);
        }
        .ct-map iframe { width: 100%; height: 200px; border: none; display: block; filter: grayscale(30%) contrast(1.1); }

        /* FAQ */
        .ct-faq-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; font-weight: 700; color: #fff; margin: 0 0 1rem;
        }
        .ct-faq-item {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding: 0.85rem 0;
        }
        .ct-faq-item:last-child { border-bottom: 1px solid rgba(255,255,255,0.07); }
        .ct-faq-q {
          display: flex; align-items: center; justify-content: space-between;
          cursor: pointer; gap: 0.75rem;
        }
        .ct-faq-q-text { font-size: 0.85rem; font-weight: 600; color: rgba(255,255,255,0.8); margin: 0; }
        .ct-faq-chevron {
          color: var(--sky); font-size: 0.7rem; flex-shrink: 0;
          transition: transform 0.25s;
        }
        .ct-faq-chevron.open { transform: rotate(180deg); }
        .ct-faq-a {
          font-size: 0.82rem; color: rgba(255,255,255,0.45);
          line-height: 1.65; margin: 0.6rem 0 0; padding-right: 1rem;
          overflow: hidden; max-height: 0; transition: max-height 0.3s ease, opacity 0.3s ease; opacity: 0;
        }
        .ct-faq-a.open { max-height: 100px; opacity: 1; }

        /* Social strip */
        .ct-panel-socials { display: flex; gap: 0.5rem; margin-top: 2rem; }
        .ct-social {
          width: 36px; height: 36px; border-radius: 8px;
          background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.4); font-size: 0.78rem; text-decoration: none;
          transition: background 0.2s, color 0.2s, transform 0.15s;
        }
        .ct-social:hover { background: var(--sky); color: var(--navy); transform: translateY(-2px); }

        /* ── Contact Form ── */
        .ct-form-card {
          background: #fff; border-radius: 20px;
          box-shadow: 0 8px 48px rgba(10,37,64,0.09), 0 2px 8px rgba(10,37,64,0.04);
          padding: 2.5rem;
        }

        .ct-form-header { margin-bottom: 2rem; }
        .ct-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem; font-weight: 700; color: var(--navy); margin: 0 0 0.3rem;
        }
        .ct-form-sub { font-size: 0.85rem; color: var(--muted); margin: 0; }

        .ct-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }

        .ct-field { display: flex; flex-direction: column; }
        .ct-field label {
          font-size: 0.75rem; font-weight: 600; color: var(--text);
          letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 0.4rem;
        }

        .ct-input-wrap { position: relative; }
        .ct-input-wrap .fi {
          position: absolute; left: 1rem; top: 50%;
          transform: translateY(-50%); color: #9eb3c2; font-size: 0.8rem; pointer-events: none;
        }
        .ct-textarea-wrap .fi { top: 1rem; transform: none; }

        .ct-input {
          width: 100%; height: 50px;
          border: 1.5px solid var(--border); border-radius: 10px;
          padding: 0 1rem 0 2.6rem;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          color: var(--navy); background: #f8fafd;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none; box-sizing: border-box;
        }
        .ct-input::placeholder { color: #b0c2cf; }
        .ct-input:focus { border-color: var(--sky); background: #fff; box-shadow: 0 0 0 3px rgba(79,195,247,0.12); }

        .ct-textarea {
          width: 100%; min-height: 140px;
          border: 1.5px solid var(--border); border-radius: 10px;
          padding: 0.85rem 1rem 0.85rem 2.6rem;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          color: var(--navy); background: #f8fafd; resize: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none; box-sizing: border-box; line-height: 1.6;
        }
        .ct-textarea::placeholder { color: #b0c2cf; }
        .ct-textarea:focus { border-color: var(--sky); background: #fff; box-shadow: 0 0 0 3px rgba(79,195,247,0.12); }

        /* Subject chips */
        .ct-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
        .ct-chip {
          font-size: 0.78rem; font-weight: 500; padding: 0.35rem 0.85rem;
          border-radius: 100px; border: 1.5px solid var(--border);
          background: #f8fafd; color: var(--muted); cursor: pointer;
          transition: all 0.2s;
        }
        .ct-chip:hover { border-color: var(--sky); color: var(--sky-dark); }
        .ct-chip.active { border-color: var(--sky); background: #e8f4fc; color: var(--sky-dark); font-weight: 600; }

        .ct-submit-btn {
          width: 100%; height: 52px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #fff; border: none; border-radius: 10px;
          font-size: 0.95rem; font-weight: 600; font-family: 'DM Sans', sans-serif;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          gap: 0.5rem; margin-top: 1.25rem;
          transition: opacity 0.2s, box-shadow 0.2s, transform 0.15s;
          box-shadow: 0 4px 16px rgba(10,37,64,0.2);
        }
        .ct-submit-btn:hover:not(:disabled) { opacity: 0.92; box-shadow: 0 6px 24px rgba(10,37,64,0.28); transform: translateY(-1px); }
        .ct-submit-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        .ct-submit-btn .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff; border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .ct-form-trust {
          display: flex; align-items: center; justify-content: center;
          gap: 1.25rem; margin-top: 1.25rem; flex-wrap: wrap;
        }
        .ct-trust-item { display: flex; align-items: center; gap: 0.35rem; font-size: 0.75rem; color: var(--muted); }
        .ct-trust-item i { color: var(--sky-dark); font-size: 0.7rem; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .ct-cards-inner { grid-template-columns: repeat(2, 1fr); }
          .ct-main-inner { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .ct-cards-inner { grid-template-columns: 1fr; }
          .ct-form-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="ct">
        {/* ── Hero ── */}
        <div className="ct-hero">
          <div className="ct-hero-eyebrow">MediCare</div>
          <h1 className="ct-hero-title">Contact Us</h1>
          <div className="ct-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/contact" className="active">
              Contact
            </Link>
          </div>
        </div>

        {/* ── Info Cards ── */}
        <section className="ct-cards-section">
          <div className="ct-cards-inner">
            {contactCards.map((c, i) => (
              <div key={i} className="ct-card">
                <div className="ct-card-icon">
                  <i className={c.icon}></i>
                </div>
                <div>
                  <h5 className="ct-card-title">{c.title}</h5>
                  {c.link ? (
                    <a href={c.link} className="ct-card-link">
                      {c.lines.map((l, j) => (
                        <p key={j} className="ct-card-line">
                          {l}
                        </p>
                      ))}
                    </a>
                  ) : (
                    c.lines.map((l, j) => (
                      <p key={j} className="ct-card-line">
                        {l}
                      </p>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Main: Info Panel + Form ── */}
        <section className="ct-main">
          <div className="ct-main-inner">
            {/* Left: Info Panel */}
            <div className="ct-info-panel">
              <p className="ct-eyebrow">Get In Touch</p>
              <h2 className="ct-panel-title">We'd Love to Hear From You</h2>
              <p className="ct-panel-desc">
                Whether you have a question about our treatments, want to book
                an appointment, or simply need dental advice — our friendly team
                is here to help. Reach out and we'll get back to you within 24
                hours.
              </p>

              {/* Google Maps embed */}
              <div className="ct-map">
                <iframe
                  title="MediCare Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14768.123456!2d70.7922!3d22.3039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE4JzE0LjAiTiA3MMKwNDcnMzIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* FAQ */}
              <h3 className="ct-faq-title">Frequently Asked</h3>
              {faqs.map((f, i) => (
                <div key={i} className="ct-faq-item">
                  <div
                    className="ct-faq-q"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <p className="ct-faq-q-text">{f.q}</p>
                    <i
                      className={`fas fa-chevron-down ct-faq-chevron${openFaq === i ? " open" : ""}`}
                    ></i>
                  </div>
                  <p className={`ct-faq-a${openFaq === i ? " open" : ""}`}>
                    {f.a}
                  </p>
                </div>
              ))}

              <div className="ct-panel-socials">
                {[
                  { icon: "fab fa-facebook-f", href: "https://facebook.com" },
                  { icon: "fab fa-instagram", href: "https://instagram.com" },
                  { icon: "fab fa-twitter", href: "https://x.com" },
                  { icon: "fab fa-linkedin-in", href: "https://linkedin.com" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="ct-social"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className={s.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="ct-form-card">
              <div className="ct-form-header">
                <h2 className="ct-form-title">Send Us a Message</h2>
                <p className="ct-form-sub">
                  Fill in the form below and we'll respond within 24 hours.
                </p>
              </div>

              {/* Quick subject chips */}
              <div style={{ marginBottom: "1.25rem" }}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "var(--text)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Quick Topic
                </p>
                <div className="ct-chips">
                  {[
                    "Book Appointment",
                    "General Enquiry",
                    "Treatment Info",
                    "Emergency",
                    "Billing",
                  ].map((chip, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`ct-chip${formData.subject === chip ? " active" : ""}`}
                      onClick={() =>
                        setFormData({ ...formData, subject: chip })
                      }
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="ct-form-grid">
                  <div className="ct-field">
                    <label>Full Name</label>
                    <div className="ct-input-wrap">
                      <i className="fas fa-user fi"></i>
                      <input
                        type="text"
                        className="ct-input"
                        placeholder="John Doe"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="ct-field">
                    <label>Email Address</label>
                    <div className="ct-input-wrap">
                      <i className="far fa-envelope fi"></i>
                      <input
                        type="email"
                        className="ct-input"
                        placeholder="you@example.com"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="ct-field" style={{ marginBottom: "1rem" }}>
                  <label>Subject</label>
                  <div className="ct-input-wrap">
                    <i className="fas fa-tag fi"></i>
                    <input
                      type="text"
                      className="ct-input"
                      placeholder="How can we help?"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="ct-field" style={{ marginBottom: "0" }}>
                  <label>Your Message</label>
                  <div className="ct-input-wrap ct-textarea-wrap">
                    <i className="fas fa-comment-alt fi"></i>
                    <textarea
                      className="ct-textarea"
                      placeholder="Tell us more about your enquiry…"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                </div>

                <button
                  className="ct-submit-btn"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="spinner"></div> Sending…
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i> Send Message
                    </>
                  )}
                </button>
              </form>

              <div className="ct-form-trust">
                <div className="ct-trust-item">
                  <i className="fas fa-lock"></i>
                  <span>Secure & private</span>
                </div>
                <div className="ct-trust-item">
                  <i className="fas fa-clock"></i>
                  <span>Reply within 24 hrs</span>
                </div>
                <div className="ct-trust-item">
                  <i className="fas fa-shield-alt"></i>
                  <span>No spam ever</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
