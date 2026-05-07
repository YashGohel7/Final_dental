import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TeamBox from "../Containers/TeamBox";
import ManageApp from "./ManageApp";

const Team = () => {
  const [DoctorList, setDoctorList] = useState([]);
  const [loading, setLoading] = useState(true);

  const getDoctorList = () => {
    const API_URL =
      process.env.NODE_ENV === "development"
        ? "http://localhost:5000/api/users"
        : "/api/users";
    axios
      .get(`${API_URL}/doctors`)
      .then((response) => {
        setDoctorList(response.data);
      })
      .catch((err) => console.error("Failed to fetch doctors:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getDoctorList();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .tm { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .tm-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; text-align: center;
          position: relative; overflow: hidden;
        }
        .tm-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .tm-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .tm-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 1rem; position: relative;
        }
        .tm-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem); font-weight: 700;
          color: #fff; margin: 0 0 1rem; letter-spacing: -0.02em; position: relative;
        }
        .tm-breadcrumb { display: flex; align-items: center; justify-content: center; gap: 0.5rem; position: relative; }
        .tm-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .tm-breadcrumb a:hover { color: #fff; }
        .tm-breadcrumb a.active { color: var(--sky); }
        .tm-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Specialties strip ── */
        .tm-specialties {
          background: var(--navy); padding: 0;
        }
        .tm-specialties-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: repeat(6, 1fr);
        }
        .tm-specialty {
          padding: 1.5rem 1rem; text-align: center;
          border-right: 1px solid rgba(255,255,255,0.07);
          transition: background 0.2s;
        }
        .tm-specialty:last-child { border-right: none; }
        .tm-specialty:hover { background: rgba(79,195,247,0.07); }
        .tm-specialty-icon {
          width: 40px; height: 40px; border-radius: 10px;
          background: rgba(79,195,247,0.12);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 0.9rem; margin: 0 auto 0.6rem;
        }
        .tm-specialty-label { font-size: 0.73rem; color: rgba(255,255,255,0.5); font-weight: 500; line-height: 1.3; }

        /* ── Intro section ── */
        .tm-intro { background: var(--cream); padding: 5rem 1.5rem 3rem; }
        .tm-intro-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1.8fr; gap: 4rem; align-items: center;
        }
        .tm-eyebrow {
          font-size: 0.74rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--sky-dark);
          display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.85rem;
        }
        .tm-eyebrow::before { content: ''; width: 24px; height: 2px; background: var(--sky-dark); border-radius: 1px; }
        .tm-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.9rem, 3vw, 2.5rem); font-weight: 700;
          color: var(--navy); line-height: 1.2; letter-spacing: -0.02em; margin: 0 0 1rem;
        }
        .tm-intro-desc { font-size: 0.915rem; color: var(--muted); line-height: 1.8; margin: 0; }

        /* Trust badges */
        .tm-trust-badges { display: flex; gap: 1.25rem; flex-wrap: wrap; }
        .tm-trust-badge {
          display: flex; align-items: center; gap: 0.65rem;
          background: #fff; border: 1px solid var(--border);
          border-radius: 12px; padding: 0.85rem 1.1rem;
          flex: 1; min-width: 140px;
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .tm-trust-badge:hover { box-shadow: 0 8px 24px rgba(10,37,64,0.07); transform: translateY(-2px); }
        .tm-badge-icon {
          width: 38px; height: 38px; border-radius: 9px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 0.85rem; flex-shrink: 0;
        }
        .tm-badge-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem; font-weight: 700; color: var(--navy); line-height: 1;
        }
        .tm-badge-label { font-size: 0.72rem; color: var(--muted); font-weight: 500; }

        /* ── Team grid section ── */
        .tm-grid-section { background: var(--cream); padding: 2rem 1.5rem 6rem; }
        .tm-grid-inner { max-width: 1280px; margin: 0 auto; }

        /* Section header */
        .tm-grid-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-bottom: 2.5rem; gap: 2rem;
        }
        .tm-appt-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: var(--navy); color: #fff; font-weight: 600; font-size: 0.875rem;
          font-family: 'DM Sans', sans-serif; padding: 0.75rem 1.5rem;
          border-radius: 10px; text-decoration: none; flex-shrink: 0;
          transition: background 0.2s, transform 0.15s;
          box-shadow: 0 4px 14px rgba(10,37,64,0.18);
        }
        .tm-appt-btn:hover { background: #0d3260; color: #fff; transform: translateY(-1px); }

        /* Skeleton loader */
        .tm-skeleton-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .tm-skeleton-card { border-radius: 16px; overflow: hidden; background: #f0f4f8; }
        .tm-skeleton-img { height: 280px; background: linear-gradient(90deg, #e8eef4 25%, #f5f8fc 50%, #e8eef4 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
        .tm-skeleton-body { padding: 1.25rem; background: #fff; }
        .tm-skeleton-line { height: 13px; border-radius: 4px; background: linear-gradient(90deg, #e8eef4 25%, #f5f8fc 50%, #e8eef4 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; margin-bottom: 0.6rem; }
        .tm-skeleton-line.short { width: 55%; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        /* Empty state */
        .tm-empty { text-align: center; padding: 4rem 1rem; color: var(--muted); }
        .tm-empty i { font-size: 3rem; color: var(--border); display: block; margin-bottom: 1rem; }
        .tm-empty p { font-size: 0.9rem; margin: 0; }

        /* ── CTA strip ── */
        .tm-cta {
          background: linear-gradient(135deg, var(--sky-dark), var(--navy-mid));
          padding: 4.5rem 1.5rem; text-align: center;
        }
        .tm-cta-inner { max-width: 620px; margin: 0 auto; }
        .tm-cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 700;
          color: #fff; margin: 0 0 0.85rem;
        }
        .tm-cta-sub { font-size: 0.925rem; color: rgba(255,255,255,0.7); line-height: 1.65; margin: 0 0 2rem; }
        .tm-cta-actions { display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap; }
        .tm-cta-primary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: #fff; color: var(--navy); font-weight: 700; font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem;
          border-radius: 10px; text-decoration: none; transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        }
        .tm-cta-primary:hover { background: var(--sky); color: var(--navy); transform: translateY(-2px); }
        .tm-cta-outline {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: transparent; color: #fff; font-weight: 600; font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem;
          border-radius: 10px; text-decoration: none;
          border: 1.5px solid rgba(255,255,255,0.45); transition: all 0.2s;
        }
        .tm-cta-outline:hover { background: rgba(255,255,255,0.1); color: #fff; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .tm-specialties-inner { grid-template-columns: repeat(3, 1fr); }
          .tm-intro-inner { grid-template-columns: 1fr; gap: 2.5rem; }
          .tm-skeleton-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .tm-specialties-inner { grid-template-columns: repeat(2, 1fr); }
          .tm-skeleton-grid { grid-template-columns: 1fr; }
          .tm-grid-header { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="tm">
        {/* ── Hero ── */}
        <div className="tm-hero">
          <div className="tm-hero-eyebrow">MediCare</div>
          <h1 className="tm-hero-title">Our Dentists</h1>
          <div className="tm-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/team" className="active">
              Our Dentists
            </Link>
          </div>
        </div>

        {/* ── Intro ── */}
        <section className="tm-intro">
          <div className="tm-intro-inner">
            <div>
              <p className="tm-eyebrow">Our Specialists</p>
              <h2 className="tm-section-title">
                Meet Our Certified & Experienced Dentists
              </h2>
              <p className="tm-intro-desc">
                Our team of board-certified specialists brings decades of
                combined expertise across every branch of dentistry. Each
                dentist is committed to delivering exceptional, personalised
                care in a warm and welcoming environment.
              </p>
            </div>
            <div className="tm-trust-badges">
              {[
                {
                  icon: "fas fa-user-md",
                  num: "24+",
                  label: "Specialist Dentists",
                },
                {
                  icon: "fas fa-award",
                  num: "18+",
                  label: "Years of Excellence",
                },
                {
                  icon: "fas fa-graduation-cap",
                  num: "100%",
                  label: "Board Certified",
                },
                { icon: "fas fa-smile", num: "12K+", label: "Happy Patients" },
              ].map((b, i) => (
                <div key={i} className="tm-trust-badge">
                  <div className="tm-badge-icon">
                    <i className={b.icon}></i>
                  </div>
                  <div>
                    <div className="tm-badge-num">{b.num}</div>
                    <div className="tm-badge-label">{b.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ManageApp (hidden utility component) ── */}
        <div style={{ display: "none" }}>
          <ManageApp />
        </div>

        {/* ── Team Grid ── */}
        <section className="tm-grid-section">
          <div className="tm-grid-inner">
            <div className="tm-grid-header">
              <div>
                <p className="tm-eyebrow">The Team</p>
                <h2 className="tm-section-title" style={{ margin: 0 }}>
                  {loading
                    ? "Loading our team…"
                    : DoctorList.length > 0
                      ? `${DoctorList.length} Dental Specialist${DoctorList.length !== 1 ? "s" : ""}`
                      : "Our Dental Team"}
                </h2>
              </div>
              <Link to="/appointment" className="tm-appt-btn">
                <i className="fas fa-calendar-plus"></i> Book Appointment
              </Link>
            </div>

            {loading ? (
              <div className="tm-skeleton-grid">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="tm-skeleton-card">
                    <div className="tm-skeleton-img"></div>
                    <div className="tm-skeleton-body">
                      <div className="tm-skeleton-line"></div>
                      <div className="tm-skeleton-line short"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : DoctorList.length > 0 ? (
              <div className="row g-4">
                <TeamBox prod={DoctorList} />
              </div>
            ) : (
              <div className="tm-empty">
                <i className="fas fa-user-md"></i>
                <p>
                  No doctors available at the moment. Please check back soon.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default Team;
