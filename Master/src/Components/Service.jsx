import React, { useState } from "react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "fas fa-tooth",
    title: "Cosmetic Dentistry",
    desc: "Transform your smile with veneers, bonding, and full smile makeovers tailored to your facial features and goals.",
    features: [
      "Porcelain Veneers",
      "Composite Bonding",
      "Smile Makeover",
      "Gum Contouring",
    ],
    img: require("../Assets/img/service-1.jpg"),
    duration: "60–90 min",
    recovery: "Minimal",
  },
  {
    icon: "fas fa-magnet",
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacements that restore full function and confidence — built to last a lifetime.",
    features: [
      "Single Implants",
      "Full Arch Restoration",
      "All-on-4",
      "Bone Grafting",
    ],
    img: require("../Assets/img/service-2.jpg"),
    duration: "2–3 hours",
    recovery: "3–5 days",
  },
  {
    icon: "fas fa-bridge",
    title: "Dental Bridges",
    desc: "Precision-crafted bridges that restore your bite, speech, and appearance after tooth loss — fixed and comfortable.",
    features: [
      "Traditional Bridges",
      "Cantilever Bridges",
      "Maryland Bridges",
      "Implant-Supported",
    ],
    img: require("../Assets/img/service-3.jpg"),
    duration: "2 visits",
    recovery: "1–2 days",
  },
  {
    icon: "fas fa-star",
    title: "Teeth Whitening",
    desc: "Professional-grade whitening for a brilliantly radiant smile — up to 8 shades brighter in a single session.",
    features: [
      "In-Chair Whitening",
      "Take-Home Kits",
      "Laser Whitening",
      "Sensitive Options",
    ],
    img: require("../Assets/img/service-4.jpg"),
    duration: "60–90 min",
    recovery: "None",
  },
  {
    icon: "fas fa-shield-alt",
    title: "Preventive Care",
    desc: "Regular cleanings, X-rays, and check-ups to catch problems early and keep your oral health in peak condition.",
    features: [
      "Scale & Polish",
      "Fluoride Treatment",
      "Oral Cancer Screening",
      "Digital X-Rays",
    ],
    img: require("../Assets/img/service-1.jpg"),
    duration: "30–60 min",
    recovery: "None",
  },
  {
    icon: "fas fa-child",
    title: "Pediatric Dentistry",
    desc: "Gentle, fun dental care designed to build positive habits and keep young smiles healthy from the very first tooth.",
    features: [
      "First Visit Check-up",
      "Sealants",
      "Fluoride Varnish",
      "Habit Counselling",
    ],
    img: require("../Assets/img/service-2.jpg"),
    duration: "30–45 min",
    recovery: "None",
  },
  {
    icon: "fas fa-align-center",
    title: "Orthodontics",
    desc: "Straighten your teeth discreetly and comfortably with modern braces and clear aligner systems.",
    features: ["Clear Aligners", "Metal Braces", "Ceramic Braces", "Retainers"],
    img: require("../Assets/img/service-3.jpg"),
    duration: "12–24 months",
    recovery: "Minimal",
  },
  {
    icon: "fas fa-procedures",
    title: "Oral Surgery",
    desc: "From wisdom tooth extractions to complex jaw procedures, our oral surgeons deliver safe, precise outcomes.",
    features: [
      "Wisdom Teeth",
      "Tooth Extraction",
      "Jaw Surgery",
      "Cyst Removal",
    ],
    img: require("../Assets/img/service-4.jpg"),
    duration: "45–120 min",
    recovery: "3–7 days",
  },
];

const process = [
  {
    step: "01",
    icon: "fas fa-calendar-check",
    title: "Book Appointment",
    desc: "Schedule online or call us. Choose your preferred date, time, and dentist.",
  },
  {
    step: "02",
    icon: "fas fa-stethoscope",
    title: "Consultation",
    desc: "Your dentist reviews your dental history and performs a thorough examination.",
  },
  {
    step: "03",
    icon: "fas fa-clipboard-list",
    title: "Treatment Plan",
    desc: "Receive a detailed, personalised treatment plan with clear pricing and timelines.",
  },
  {
    step: "04",
    icon: "fas fa-smile",
    title: "Your New Smile",
    desc: "Undergo treatment in comfort and leave with results that exceed your expectations.",
  },
];

const Service = () => {
  const [activeService, setActiveService] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .sv { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .sv-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .sv-hero::before {
          content: '';
          position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .sv-hero::after {
          content: '';
          position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .sv-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 1rem; position: relative;
        }
        .sv-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem); font-weight: 700;
          color: #fff; margin: 0 0 1rem; letter-spacing: -0.02em; position: relative;
        }
        .sv-breadcrumb { display: flex; align-items: center; justify-content: center; gap: 0.5rem; position: relative; }
        .sv-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .sv-breadcrumb a:hover { color: #fff; }
        .sv-breadcrumb a.active { color: var(--sky); }
        .sv-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Intro ── */
        .sv-intro {
          background: var(--cream);
          padding: 5rem 1.5rem 4rem;
        }
        .sv-intro-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center;
        }
        .sv-eyebrow {
          font-size: 0.74rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--sky-dark);
          display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.85rem;
        }
        .sv-eyebrow::before { content: ''; width: 24px; height: 2px; background: var(--sky-dark); border-radius: 1px; }
        .sv-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.9rem, 3vw, 2.6rem); font-weight: 700;
          color: var(--navy); line-height: 1.2; letter-spacing: -0.02em; margin: 0 0 1.1rem;
        }
        .sv-intro-desc { font-size: 0.925rem; color: var(--muted); line-height: 1.8; margin-bottom: 1.75rem; }

        /* Before/after split */
        .sv-split {
          position: relative; border-radius: 20px;
          overflow: hidden; box-shadow: 0 24px 64px rgba(10,37,64,0.13);
          height: 420px;
        }
        .sv-split img { position: absolute; width: 100%; height: 100%; object-fit: cover; display: block; }
        .sv-split img:last-child { clip-path: inset(0 50% 0 0); transition: clip-path 0.3s ease; }
        .sv-split:hover img:last-child { clip-path: inset(0 0% 0 0); }
        .sv-split-label {
          position: absolute; bottom: 1rem; z-index: 2;
          background: rgba(10,37,64,0.75); color: #fff;
          font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; padding: 0.35rem 0.75rem; border-radius: 6px;
          backdrop-filter: blur(4px);
        }
        .sv-split-label.before { left: 1rem; }
        .sv-split-label.after { right: 1rem; }
        .sv-split-hint {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          z-index: 3; background: rgba(79,195,247,0.9); color: #0a2540;
          font-size: 0.72rem; font-weight: 700; padding: 0.4rem 0.85rem;
          border-radius: 100px; white-space: nowrap; pointer-events: none;
          opacity: 1; transition: opacity 0.3s;
        }
        .sv-split:hover .sv-split-hint { opacity: 0; }

        .sv-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: var(--navy); color: #fff; font-weight: 600; font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem;
          border-radius: 10px; text-decoration: none; border: none; cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(10,37,64,0.18);
        }
        .sv-btn:hover { background: #0d3260; color: #fff; transform: translateY(-2px); }

        /* ── Services grid ── */
        .sv-grid-section {
          background: #fff; padding: 6rem 1.5rem;
        }
        .sv-grid-inner { max-width: 1280px; margin: 0 auto; }
        .sv-section-header { text-align: center; margin-bottom: 3.5rem; }
        .sv-section-header .sv-eyebrow { justify-content: center; }
        .sv-section-header .sv-eyebrow::before { display: none; }

        .sv-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem;
        }

        .sv-card {
          background: var(--cream);
          border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
        }
        .sv-card:hover, .sv-card.active {
          transform: translateY(-6px);
          box-shadow: 0 20px 48px rgba(10,37,64,0.10);
          border-color: #c8def0;
        }
        .sv-card-img { height: 180px; overflow: hidden; position: relative; }
        .sv-card-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
        .sv-card:hover .sv-card-img img { transform: scale(1.06); }
        .sv-card-img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,37,64,0.45) 0%, transparent 55%); }
        .sv-card-img-icon {
          position: absolute; bottom: 0.85rem; left: 0.85rem;
          width: 36px; height: 36px; border-radius: 9px;
          background: var(--sky); display: flex; align-items: center;
          justify-content: center; color: var(--navy); font-size: 0.85rem;
        }
        .sv-card-body { padding: 1.25rem; }
        .sv-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; font-weight: 700; color: var(--navy); margin: 0 0 0.5rem;
        }
        .sv-card-desc { font-size: 0.8rem; color: var(--muted); line-height: 1.6; margin: 0 0 0.85rem; }
        .sv-card-meta { display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .sv-card-tag {
          display: flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 600; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.25rem 0.6rem; border-radius: 6px;
        }
        .sv-card-tag i { font-size: 0.65rem; }

        /* Expanded detail panel */
        .sv-detail-panel {
          background: var(--navy);
          border-radius: 16px; padding: 2rem 2.5rem;
          margin-top: 1.5rem;
          display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem;
          align-items: center;
          animation: svSlideIn 0.3s ease;
        }
        @keyframes svSlideIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        .sv-detail-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem; font-weight: 700; color: #fff; margin: 0 0 0.75rem;
        }
        .sv-detail-desc { font-size: 0.875rem; color: rgba(255,255,255,0.6); line-height: 1.7; margin: 0 0 1.25rem; }
        .sv-detail-features { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1.5rem; }
        .sv-detail-feat {
          display: flex; align-items: center; gap: 0.45rem;
          font-size: 0.83rem; color: rgba(255,255,255,0.7); font-weight: 500;
        }
        .sv-detail-feat i { color: var(--sky); font-size: 0.65rem; flex-shrink: 0; }
        .sv-detail-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: var(--sky); color: var(--navy); font-weight: 700;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          padding: 0.75rem 1.4rem; border-radius: 9px; text-decoration: none;
          transition: background 0.2s, transform 0.15s;
        }
        .sv-detail-btn:hover { background: #38b2e8; color: var(--navy); transform: translateY(-1px); }
        .sv-detail-img { border-radius: 14px; overflow: hidden; height: 240px; }
        .sv-detail-img img { width: 100%; height: 100%; object-fit: cover; display: block; }

        /* ── Process ── */
        .sv-process { background: var(--cream); padding: 6rem 1.5rem; }
        .sv-process-inner { max-width: 1280px; margin: 0 auto; }
        .sv-process-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-top: 3.5rem; position: relative; }
        .sv-process-grid::before {
          content: '';
          position: absolute; top: 28px; left: calc(12.5% + 1px); right: calc(12.5% + 1px);
          height: 2px; background: var(--border); z-index: 0;
        }
        .sv-process-card { text-align: center; position: relative; z-index: 1; }
        .sv-process-icon-wrap {
          width: 56px; height: 56px; border-radius: 50%;
          background: #fff; border: 2px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 1.25rem; position: relative;
          transition: background 0.3s, border-color 0.3s;
          box-shadow: 0 4px 16px rgba(10,37,64,0.08);
        }
        .sv-process-card:hover .sv-process-icon-wrap {
          background: var(--navy); border-color: var(--navy);
        }
        .sv-process-icon-wrap i { color: var(--sky-dark); font-size: 1rem; transition: color 0.3s; }
        .sv-process-card:hover .sv-process-icon-wrap i { color: var(--sky); }
        .sv-process-step {
          position: absolute; top: -8px; right: -8px;
          width: 22px; height: 22px; border-radius: 50%;
          background: var(--sky); color: var(--navy);
          font-size: 0.6rem; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
        }
        .sv-process-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; font-weight: 700; color: var(--navy); margin: 0 0 0.5rem;
        }
        .sv-process-desc { font-size: 0.82rem; color: var(--muted); line-height: 1.65; margin: 0; }

        /* ── CTA ── */
        .sv-cta {
          background: linear-gradient(135deg, var(--sky-dark), var(--navy-mid));
          padding: 4.5rem 1.5rem; text-align: center;
        }
        .sv-cta-inner { max-width: 640px; margin: 0 auto; }
        .sv-cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 700;
          color: #fff; margin: 0 0 0.85rem;
        }
        .sv-cta-sub { font-size: 0.925rem; color: rgba(255,255,255,0.7); line-height: 1.65; margin: 0 0 2rem; }
        .sv-cta-actions { display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap; }
        .sv-cta-primary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: #fff; color: var(--navy); font-weight: 700; font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem;
          border-radius: 10px; text-decoration: none; transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        }
        .sv-cta-primary:hover { background: var(--sky); color: var(--navy); transform: translateY(-2px); }
        .sv-cta-outline {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: transparent; color: #fff; font-weight: 600; font-size: 0.9rem;
          font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem;
          border-radius: 10px; text-decoration: none;
          border: 1.5px solid rgba(255,255,255,0.45); transition: all 0.2s;
        }
        .sv-cta-outline:hover { background: rgba(255,255,255,0.1); color: #fff; }

        /* ── Responsive ── */
        @media (max-width: 1200px) { .sv-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 1024px) {
          .sv-intro-inner { grid-template-columns: 1fr; gap: 3rem; }
          .sv-split { height: 320px; }
          .sv-grid { grid-template-columns: repeat(2, 1fr); }
          .sv-process-grid { grid-template-columns: repeat(2, 1fr); }
          .sv-process-grid::before { display: none; }
          .sv-detail-panel { grid-template-columns: 1fr; }
          .sv-detail-img { height: 200px; }
        }
        @media (max-width: 640px) {
          .sv-grid { grid-template-columns: 1fr; }
          .sv-process-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="sv">
        {/* ── Hero ── */}
        <div className="sv-hero">
          <div className="sv-hero-eyebrow">MediCare</div>
          <h1 className="sv-hero-title">Our Services</h1>
          <div className="sv-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/service" className="active">
              Services
            </Link>
          </div>
        </div>

        {/* ── Intro + Before/After ── */}
        <section className="sv-intro">
          <div className="sv-intro-inner">
            <div>
              <p className="sv-eyebrow">What We Do</p>
              <h2 className="sv-section-title">
                We Offer the Best Quality Dental Services
              </h2>
              <p className="sv-intro-desc">
                From routine check-ups to full smile transformations, our expert
                team of 24 specialists delivers precision dental care using the
                latest technology. Every treatment is personalised, every result
                is exceptional.
              </p>
              <Link to="/appointment" className="sv-btn">
                <i className="fas fa-calendar-plus"></i> Book a Consultation
              </Link>
            </div>

            {/* Before / After slider (hover reveal) */}
            <div className="sv-split">
              <img
                src={require("../Assets/img/before.jpg")}
                alt="Before treatment"
              />
              <img
                src={require("../Assets/img/after.jpg")}
                alt="After treatment"
              />
              <span className="sv-split-label before">Before</span>
              <span className="sv-split-label after">After</span>
              <span className="sv-split-hint">
                <i
                  className="fas fa-hand-pointer"
                  style={{ marginRight: "0.3rem" }}
                ></i>
                Hover to reveal
              </span>
            </div>
          </div>
        </section>

        {/* ── Services Grid ── */}
        <section className="sv-grid-section">
          <div className="sv-grid-inner">
            <div className="sv-section-header">
              <p className="sv-eyebrow">All Services</p>
              <h2
                className="sv-section-title"
                style={{ margin: "0 auto 0.5rem" }}
              >
                Explore Our Treatments
              </h2>
            </div>

            <div className="sv-grid">
              {services.map((svc, i) => (
                <div
                  key={i}
                  className={`sv-card${activeService === i ? " active" : ""}`}
                  onClick={() =>
                    setActiveService(activeService === i ? null : i)
                  }
                >
                  <div className="sv-card-img">
                    <img src={svc.img} alt={svc.title} />
                    <div className="sv-card-img-overlay"></div>
                    <div className="sv-card-img-icon">
                      <i className={svc.icon}></i>
                    </div>
                  </div>
                  <div className="sv-card-body">
                    <h4 className="sv-card-title">{svc.title}</h4>
                    <p className="sv-card-desc">{svc.desc}</p>
                    <div className="sv-card-meta">
                      <span className="sv-card-tag">
                        <i className="far fa-clock"></i>
                        {svc.duration}
                      </span>
                      <span className="sv-card-tag">
                        <i className="fas fa-bed"></i>
                        {svc.recovery}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Expanded detail panel */}
            {activeService !== null && (
              <div className="sv-detail-panel">
                <div>
                  <h3 className="sv-detail-title">
                    {services[activeService].title}
                  </h3>
                  <p className="sv-detail-desc">
                    {services[activeService].desc}
                  </p>
                  <div className="sv-detail-features">
                    {services[activeService].features.map((f, i) => (
                      <div key={i} className="sv-detail-feat">
                        <i className="fas fa-check-circle"></i> {f}
                      </div>
                    ))}
                  </div>
                  <Link to="/appointment" className="sv-detail-btn">
                    <i className="fas fa-calendar-plus"></i> Book This Treatment
                  </Link>
                </div>
                <div className="sv-detail-img">
                  <img
                    src={services[activeService].img}
                    alt={services[activeService].title}
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── How It Works ── */}
        <section className="sv-process">
          <div className="sv-process-inner">
            <div style={{ textAlign: "center" }}>
              <p className="sv-eyebrow" style={{ justifyContent: "center" }}>
                Simple Process
              </p>
              <h2 className="sv-section-title" style={{ margin: "0 auto" }}>
                How It Works
              </h2>
            </div>
            <div className="sv-process-grid">
              {process.map((p, i) => (
                <div key={i} className="sv-process-card">
                  <div className="sv-process-icon-wrap">
                    <i className={p.icon}></i>
                    <span className="sv-process-step">{p.step}</span>
                  </div>
                  <h4 className="sv-process-title">{p.title}</h4>
                  <p className="sv-process-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Service;
