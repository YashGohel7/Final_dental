import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  const stats = [
    { num: "12,000+", label: "Happy Patients", icon: "fas fa-smile" },
    { num: "18+", label: "Years Experience", icon: "fas fa-award" },
    { num: "24", label: "Specialist Dentists", icon: "fas fa-user-md" },
    { num: "99%", label: "Satisfaction Rate", icon: "fas fa-star" },
  ];

  const values = [
    {
      icon: "fas fa-heart",
      title: "Patient-First Care",
      desc: "Every decision we make is guided by what's best for the patient. We listen, we understand, and we deliver.",
    },
    {
      icon: "fas fa-microscope",
      title: "Advanced Technology",
      desc: "We invest in cutting-edge dental equipment to ensure precise diagnoses and pain-free treatments.",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Safety & Hygiene",
      desc: "Our clinic adheres to the highest sterilisation standards, exceeding ISO guidelines for patient safety.",
    },
    {
      icon: "fas fa-hand-holding-heart",
      title: "Compassionate Approach",
      desc: "Dental anxiety is real. Our team is trained to make every visit calm, comfortable, and stress-free.",
    },
    {
      icon: "fas fa-graduation-cap",
      title: "Continuous Learning",
      desc: "Our dentists regularly attend international conferences and training to bring the latest techniques to you.",
    },
    {
      icon: "fas fa-rupee-sign",
      title: "Transparent Pricing",
      desc: "No hidden fees, no surprises. We believe quality dental care should be accessible and honestly priced.",
    },
  ];

  const milestones = [
    {
      year: "2006",
      title: "Founded",
      desc: "MediCare opened its doors with a single vision: compassionate, world-class dentistry for every patient.",
    },
    {
      year: "2010",
      title: "Expanded Facilities",
      desc: "Moved to a larger, fully-equipped clinic with 8 treatment rooms and a dedicated children's zone.",
    },
    {
      year: "2015",
      title: "Award Recognition",
      desc: "Received the National Dental Excellence Award for Outstanding Patient Care.",
    },
    {
      year: "2020",
      title: "Digital Dentistry",
      desc: "Adopted full digital workflows including 3D imaging, CAD/CAM crowns, and tele-dentistry consultations.",
    },
    {
      year: "2024",
      title: "Serving 12,000+",
      desc: "Proudly crossed 12,000 happy patients across Gujarat with an expanding team of 24 specialists.",
    },
  ];

  const checks = [
    "Award Winning Practice",
    "ISO Certified Facility",
    "24/7 Emergency Care",
    "Pain-Free Treatments",
    "Experienced Specialists",
    "Transparent Pricing",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540;
          --navy-mid: #1a4a7a;
          --sky: #4fc3f7;
          --sky-dark: #0a7bbf;
          --cream: #faf8f5;
          --text: #3d5166;
          --muted: #7a94aa;
          --border: #e8eef4;
        }

        .ab { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ab-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .ab-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .ab-hero::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0; right: 0;
          height: 60px;
          background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }

        .ab-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(79,195,247,0.15);
          border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.35rem 0.85rem;
          border-radius: 100px;
          margin-bottom: 1rem;
          position: relative;
        }

        .ab-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem);
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 1rem;
          letter-spacing: -0.02em;
          position: relative;
        }

        .ab-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          position: relative;
        }

        .ab-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ab-breadcrumb a:hover { color: #fff; }
        .ab-breadcrumb a.active { color: var(--sky); }
        .ab-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Stats band ── */
        .ab-stats {
          background: var(--navy);
          margin-top: -1px;
        }

        .ab-stats-inner {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          max-width: 1280px;
          margin: 0 auto;
        }

        .ab-stat {
          padding: 1.75rem 1.5rem;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          gap: 1rem;
          justify-content: center;
        }

        .ab-stat:last-child { border-right: none; }

        .ab-stat-icon {
          width: 44px; height: 44px;
          border-radius: 10px;
          background: rgba(79,195,247,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--sky);
          font-size: 1rem;
          flex-shrink: 0;
        }

        .ab-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: var(--sky);
          line-height: 1;
          margin-bottom: 0.15rem;
        }

        .ab-stat-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.48);
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-weight: 500;
        }

        /* ── Story section ── */
        .ab-story {
          background: var(--cream);
          padding: 6rem 1.5rem;
        }

        .ab-story-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        .ab-eyebrow {
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--sky-dark);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.85rem;
        }

        .ab-eyebrow::before {
          content: '';
          width: 24px; height: 2px;
          background: var(--sky-dark);
          border-radius: 1px;
        }

        .ab-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.9rem, 3vw, 2.6rem);
          font-weight: 700;
          color: var(--navy);
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin: 0 0 1rem;
        }

        .ab-lead {
          font-size: 1rem;
          color: var(--navy);
          font-style: italic;
          font-family: 'Cormorant Garamond', serif;
          line-height: 1.65;
          margin-bottom: 1.25rem;
          font-weight: 600;
        }

        .ab-desc {
          font-size: 0.925rem;
          color: var(--muted);
          line-height: 1.8;
          margin-bottom: 2rem;
        }

        .ab-checks {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .ab-check {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--navy);
        }

        .ab-check-icon {
          width: 20px; height: 20px;
          border-radius: 50%;
          background: #e8f4fc;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ab-check-icon i { color: var(--sky-dark); font-size: 0.6rem; }

        .ab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--navy);
          color: #ffffff;
          font-weight: 600;
          font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif;
          padding: 0.85rem 1.75rem;
          border-radius: 10px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(10,37,64,0.18);
        }

        .ab-btn:hover { background: #0d3260; color: #fff; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(10,37,64,0.25); }

        /* Image */
        .ab-img-wrap {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 24px 64px rgba(10,37,64,0.13);
        }

        .ab-img-wrap img {
          width: 100%; height: 540px;
          object-fit: cover;
          display: block;
        }

        .ab-img-badge {
          position: absolute;
          bottom: 2rem; left: 2rem;
          background: var(--navy);
          border-radius: 14px;
          padding: 1rem 1.3rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          box-shadow: 0 8px 32px rgba(10,37,64,0.3);
        }

        .ab-img-badge-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--sky);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--navy);
          font-size: 1rem;
          flex-shrink: 0;
        }

        .ab-img-badge-text strong { display: block; color: #fff; font-size: 1rem; font-weight: 700; font-family: 'Cormorant Garamond', serif; }
        .ab-img-badge-text span { color: rgba(255,255,255,0.55); font-size: 0.75rem; }

        /* Decorative ring */
        .ab-img-ring {
          position: absolute;
          top: -20px; right: -20px;
          width: 100px; height: 100px;
          border-radius: 50%;
          border: 12px solid rgba(79,195,247,0.15);
          pointer-events: none;
        }

        /* ── Values section ── */
        .ab-values {
          background: #ffffff;
          padding: 6rem 1.5rem;
        }

        .ab-values-inner { max-width: 1280px; margin: 0 auto; }

        .ab-section-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .ab-section-header .ab-eyebrow { justify-content: center; }
        .ab-section-header .ab-eyebrow::before { display: none; }

        .ab-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .ab-value-card {
          background: var(--cream);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
        }

        .ab-value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(10,37,64,0.08);
          border-color: #c8def0;
        }

        .ab-value-icon {
          width: 52px; height: 52px;
          border-radius: 14px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--sky);
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          box-shadow: 0 4px 14px rgba(10,37,64,0.18);
        }

        .ab-value-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--navy);
          margin: 0 0 0.6rem;
        }

        .ab-value-desc {
          font-size: 0.845rem;
          color: var(--muted);
          line-height: 1.7;
          margin: 0;
        }

        /* ── Timeline ── */
        .ab-timeline {
          background: var(--navy);
          padding: 6rem 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .ab-timeline::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .ab-timeline-inner {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
        }

        .ab-timeline-line {
          position: absolute;
          left: 80px;
          top: 0; bottom: 0;
          width: 2px;
          background: rgba(79,195,247,0.2);
        }

        .ab-milestone {
          display: flex;
          gap: 2.5rem;
          align-items: flex-start;
          padding: 0 0 2.5rem;
          position: relative;
        }

        .ab-milestone:last-child { padding-bottom: 0; }

        .ab-milestone-year {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--sky);
          min-width: 60px;
          text-align: right;
          flex-shrink: 0;
          padding-top: 0.1rem;
        }

        .ab-milestone-dot {
          width: 14px; height: 14px;
          border-radius: 50%;
          background: var(--sky);
          border: 3px solid var(--navy);
          box-shadow: 0 0 0 3px rgba(79,195,247,0.3);
          flex-shrink: 0;
          margin-top: 0.25rem;
          position: relative;
          z-index: 1;
        }

        .ab-milestone-content { flex: 1; }

        .ab-milestone-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.4rem;
        }

        .ab-milestone-desc {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.5);
          line-height: 1.65;
          margin: 0;
        }

        /* ── CTA strip ── */
        .ab-cta {
          background: linear-gradient(135deg, var(--sky-dark), var(--navy-mid));
          padding: 4.5rem 1.5rem;
          text-align: center;
        }

        .ab-cta-inner { max-width: 640px; margin: 0 auto; }

        .ab-cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.85rem;
          letter-spacing: -0.01em;
        }

        .ab-cta-sub {
          font-size: 0.925rem;
          color: rgba(255,255,255,0.7);
          line-height: 1.65;
          margin: 0 0 2rem;
        }

        .ab-cta-actions { display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap; }

        .ab-cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #ffffff;
          color: var(--navy);
          font-weight: 700;
          font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif;
          padding: 0.85rem 1.75rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        }

        .ab-cta-btn-primary:hover { background: var(--sky); color: var(--navy); transform: translateY(-2px); }

        .ab-cta-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          color: #ffffff;
          font-weight: 600;
          font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif;
          padding: 0.85rem 1.75rem;
          border-radius: 10px;
          text-decoration: none;
          border: 1.5px solid rgba(255,255,255,0.45);
          transition: all 0.2s;
        }

        .ab-cta-btn-outline:hover { background: rgba(255,255,255,0.1); color: #fff; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .ab-values-grid { grid-template-columns: repeat(2, 1fr); }
          .ab-story-inner { grid-template-columns: 1fr; gap: 3rem; }
          .ab-img-wrap img { height: 380px; }
        }

        @media (max-width: 768px) {
          .ab-stats-inner { grid-template-columns: repeat(2, 1fr); }
          .ab-values-grid { grid-template-columns: 1fr; }
          .ab-checks { grid-template-columns: 1fr; }
          .ab-timeline-line { left: 60px; }
          .ab-milestone-year { min-width: 44px; font-size: 1rem; }
          .ab-stat { flex-direction: column; gap: 0.4rem; }
        }
      `}</style>

      <div className="ab">
        {/* ── Hero ── */}
        <div className="ab-hero">
          <div className="ab-hero-eyebrow">MediCare</div>
          <h1 className="ab-hero-title">About Our Clinic</h1>
          <div className="ab-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/about" className="active">
              About Us
            </Link>
          </div>
        </div>

        {/* ── Our Story ── */}
        <section className="ab-story">
          <div className="ab-story-inner">
            <div>
              <p className="ab-eyebrow">Our Story</p>
              <h2 className="ab-section-title">
                The Dental Clinic the World Trusts
              </h2>
              <p className="ab-lead">
                Rooted in compassion, driven by excellence — we've spent 18
                years crafting smiles and changing lives across Gujarat.
              </p>
              <p className="ab-desc">
                Founded in 2006, MediCare was built on a simple belief: every
                patient deserves world-class dental care delivered with warmth
                and honesty. From our first clinic to our award-winning practice
                today, that belief has never changed. We combine the latest
                dental technology with a deeply human approach, ensuring every
                visit is as comfortable as it is effective.
              </p>
              <div className="ab-checks">
                {checks.map((item, i) => (
                  <div key={i} className="ab-check">
                    <div className="ab-check-icon">
                      <i className="fas fa-check"></i>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/appointment" className="ab-btn">
                <i className="fas fa-calendar-plus"></i> Book an Appointment
              </Link>
            </div>

            <div className="ab-img-wrap">
              <img
                src={require("../Assets/img/about.jpg")}
                alt="About MediCare"
              />
              <div className="ab-img-ring"></div>
              <div className="ab-img-badge">
                <div className="ab-img-badge-icon">
                  <i className="fas fa-award"></i>
                </div>
                <div className="ab-img-badge-text">
                  <strong>18+ Years</strong>
                  <span>of Dental Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Our Values ── */}
        <section className="ab-values">
          <div className="ab-values-inner">
            <div className="ab-section-header">
              <p className="ab-eyebrow">What We Stand For</p>
              <h2 className="ab-section-title" style={{ margin: "0 auto" }}>
                Our Core Values
              </h2>
            </div>
            <div className="ab-values-grid">
              {values.map((v, i) => (
                <div key={i} className="ab-value-card">
                  <div className="ab-value-icon">
                    <i className={v.icon}></i>
                  </div>
                  <h4 className="ab-value-title">{v.title}</h4>
                  <p className="ab-value-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Timeline ── */}
        <section className="ab-timeline">
          <div className="ab-timeline-inner">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p
                className="ab-eyebrow"
                style={{ color: "var(--sky)", justifyContent: "center" }}
              >
                Our Journey
              </p>
              <h2 className="ab-section-title" style={{ color: "#ffffff" }}>
                Milestones That Define Us
              </h2>
            </div>

            <div style={{ position: "relative" }}>
              <div className="ab-timeline-line"></div>
              {milestones.map((m, i) => (
                <div key={i} className="ab-milestone">
                  <div className="ab-milestone-year">{m.year}</div>
                  <div className="ab-milestone-dot"></div>
                  <div className="ab-milestone-content">
                    <h4 className="ab-milestone-title">{m.title}</h4>
                    <p className="ab-milestone-desc">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
