import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TeamBox from "../Containers/TeamBox";
import axios from "axios";

/* ─── Scroll reveal hook ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const Index = () => {
  useReveal();
  const [activeSlide, setActiveSlide] = useState(0);

  // ── Fetch doctors and pass as prop to TeamBox ──────────────
  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const API_URL =
          process.env.NODE_ENV === "development"
            ? "http://localhost:5000/api/users"
            : "/api/users";
        const { data } = await axios.get(`${API_URL}/doctors`);
        setDoctors(data);
      } catch (err) {
        console.error("Failed to fetch doctors:", err);
      } finally {
        setDoctorsLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const slides = [
    {
      headline: "Advanced Dental Care",
      sub: "Where Science Meets a Beautiful Smile",
      img: require("../Assets/img/carousel-1.jpg"),
    },
    {
      headline: "Trusted by Thousands",
      sub: "Award-winning dentists. Gentle touch. Real results.",
      img: require("../Assets/img/carousel-2.jpg"),
    },
  ];

  useEffect(() => {
    const timer = setInterval(
      () => setActiveSlide((s) => (s + 1) % slides.length),
      5000,
    );
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { num: "12,000+", label: "Happy Patients" },
    { num: "18", label: "Years of Excellence" },
    { num: "24", label: "Expert Dentists" },
    { num: "99%", label: "Satisfaction Rate" },
  ];

  const services = [
    {
      icon: "fas fa-tooth",
      title: "Cosmetic Dentistry",
      desc: "Veneers, bonding & smile makeovers crafted to perfection.",
      img: require("../Assets/img/service-1.jpg"),
    },
    {
      icon: "fas fa-magnet",
      title: "Dental Implants",
      desc: "Permanent, natural-looking replacements for missing teeth.",
      img: require("../Assets/img/service-2.jpg"),
    },
    {
      icon: "fas fa-shield-alt",
      title: "Dental Bridges",
      desc: "Restore your bite and confidence with precision-fit bridges.",
      img: require("../Assets/img/service-3.jpg"),
    },
    {
      icon: "fas fa-star",
      title: "Teeth Whitening",
      desc: "Professional-grade whitening for a radiant, luminous smile.",
      img: require("../Assets/img/service-4.jpg"),
    },
    {
      icon: "fas fa-heartbeat",
      title: "Preventive Care",
      desc: "Regular cleanings and check-ups to protect your oral health.",
      img: require("../Assets/img/service-1.jpg"),
    },
    {
      icon: "fas fa-child",
      title: "Pediatric Dentistry",
      desc: "Gentle, fun dental care designed for children of all ages.",
      img: require("../Assets/img/service-2.jpg"),
    },
  ];

  const hours = [
    { day: "Monday – Friday", time: "8:00 am – 9:00 pm" },
    { day: "Saturday", time: "8:00 am – 7:00 pm" },
    { day: "Sunday", time: "Closed" },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Patient since 2019",
      text: "The most comfortable dental experience I've ever had. The staff are incredibly gentle and professional. My smile has never looked better!",
      rating: 5,
    },
    {
      name: "Rahul Mehta",
      role: "Patient since 2021",
      text: "I was terrified of dentists until I came here. The team made me feel completely at ease. The implant procedure was painless and the result is stunning.",
      rating: 5,
    },
    {
      name: "Anjali Patel",
      role: "Patient since 2020",
      text: "Brought my whole family here. Kids love it — no tears, just smiles! The doctors are incredibly patient and skilled.",
      rating: 5,
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4; --white: #ffffff;
        }

        .hp { font-family: 'DM Sans', sans-serif; color: var(--text); background: var(--white); overflow-x: hidden; }

        .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .reveal.revealed { opacity: 1; transform: none; }
        .reveal.delay-1 { transition-delay: 0.1s; }
        .reveal.delay-2 { transition-delay: 0.2s; }
        .reveal.delay-3 { transition-delay: 0.35s; }

        /* HERO */
        .hp-hero { position: relative; height: 92vh; min-height: 580px; max-height: 820px; overflow: hidden; }
        .hp-hero-slide { position: absolute; inset: 0; opacity: 0; transition: opacity 0.9s ease; }
        .hp-hero-slide.active { opacity: 1; }
        .hp-hero-slide img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.04); transition: transform 6s ease; display: block; }
        .hp-hero-slide.active img { transform: scale(1); }
        .hp-hero-overlay { position: absolute; inset: 0; background: linear-gradient(105deg, rgba(10,37,64,0.82) 0%, rgba(10,37,64,0.45) 55%, rgba(10,37,64,0.15) 100%); }
        .hp-hero-content { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; padding: 0 5% 0 7%; max-width: 780px; }
        .hp-hero-eyebrow { display: inline-flex; align-items: center; gap: 0.6rem; background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.35); color: var(--sky); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.4rem 0.9rem; border-radius: 100px; margin-bottom: 1.5rem; width: fit-content; }
        .hp-hero-eyebrow::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--sky); animation: hpPulse 2s infinite; }
        @keyframes hpPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }
        .hp-hero-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.6rem, 5.5vw, 4.2rem); font-weight: 700; color: #fff; line-height: 1.1; margin: 0 0 1.25rem; letter-spacing: -0.02em; }
        .hp-hero-sub { font-size: 1.05rem; color: rgba(255,255,255,0.72); line-height: 1.6; margin: 0 0 2.25rem; max-width: 480px; font-weight: 300; }
        .hp-hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
        .hp-btn-primary { display: inline-flex; align-items: center; gap: 0.5rem; background: var(--sky); color: var(--navy); font-weight: 700; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem; border-radius: 10px; text-decoration: none; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s, box-shadow 0.2s; box-shadow: 0 4px 20px rgba(79,195,247,0.35); }
        .hp-btn-primary:hover { background: #38b2e8; color: var(--navy); transform: translateY(-2px); }
        .hp-btn-outline { display: inline-flex; align-items: center; gap: 0.5rem; background: transparent; color: #fff; font-weight: 600; font-size: 0.9rem; font-family: 'DM Sans', sans-serif; padding: 0.85rem 1.75rem; border-radius: 10px; text-decoration: none; border: 1.5px solid rgba(255,255,255,0.45); cursor: pointer; transition: all 0.2s; }
        .hp-btn-outline:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .hp-hero-dots { position: absolute; bottom: 2rem; left: 7%; display: flex; gap: 0.5rem; z-index: 10; }
        .hp-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.35); border: none; cursor: pointer; padding: 0; transition: all 0.3s; }
        .hp-dot.active { width: 28px; border-radius: 4px; background: var(--sky); }
        .hp-hero-arrow { position: absolute; top: 50%; transform: translateY(-50%); z-index: 10; width: 48px; height: 48px; border-radius: 50%; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 0.85rem; transition: background 0.2s; }
        .hp-hero-arrow:hover { background: rgba(255,255,255,0.22); }
        .hp-hero-arrow.prev { left: 2rem; }
        .hp-hero-arrow.next { right: 2rem; }

        /* STATS */
        .hp-stats { background: var(--navy); }
        .hp-stats-inner { display: grid; grid-template-columns: repeat(4, 1fr); max-width: 1280px; margin: 0 auto; }
        .hp-stat { padding: 2rem 1.5rem; text-align: center; border-right: 1px solid rgba(255,255,255,0.08); }
        .hp-stat:last-child { border-right: none; }
        .hp-stat-num { font-family: 'Cormorant Garamond', serif; font-size: 2.4rem; font-weight: 700; color: var(--sky); line-height: 1; margin-bottom: 0.3rem; }
        .hp-stat-label { font-size: 0.8rem; color: rgba(255,255,255,0.55); letter-spacing: 0.05em; text-transform: uppercase; font-weight: 500; }

        /* BANNER */
        .hp-banner { background: var(--cream); padding: 5rem 1.5rem; }
        .hp-banner-inner { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .hp-banner-card { border-radius: 16px; padding: 2.5rem; position: relative; overflow: hidden; }
        .hp-banner-card.hours { background: var(--navy); }
        .hp-banner-card.cta { background: linear-gradient(135deg, #0e7c59, #1aab7a); }
        .hp-banner-card-title { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 700; color: #fff; margin: 0 0 1.5rem; display: flex; align-items: center; gap: 0.6rem; }
        .hp-banner-card-title i { color: var(--sky); }
        .hp-banner-card.cta .hp-banner-card-title i { color: rgba(255,255,255,0.7); }
        .hp-hours-row { display: flex; justify-content: space-between; padding: 0.65rem 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 0.9rem; }
        .hp-hours-row:last-of-type { border-bottom: none; }
        .hp-hours-row .day { color: rgba(255,255,255,0.6); font-weight: 500; }
        .hp-hours-row .time { color: #fff; font-weight: 600; }
        .hp-banner-appt-btn { display: inline-flex; align-items: center; gap: 0.5rem; background: var(--sky); color: var(--navy); font-weight: 700; font-size: 0.88rem; font-family: 'DM Sans', sans-serif; padding: 0.75rem 1.5rem; border-radius: 9px; text-decoration: none; margin-top: 1.5rem; transition: background 0.2s, transform 0.15s; }
        .hp-banner-appt-btn:hover { background: #38b2e8; color: var(--navy); transform: translateY(-1px); }
        .hp-cta-phone { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 700; color: #fff; margin: 0.5rem 0 0; }
        .hp-cta-desc { color: rgba(255,255,255,0.75); font-size: 0.9rem; line-height: 1.6; margin-bottom: 1rem; }

        /* ABOUT */
        .hp-about { padding: 6rem 1.5rem; background: #fff; }
        .hp-about-inner { max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
        .hp-section-eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--sky-dark); display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
        .hp-section-eyebrow::before { content: ''; width: 24px; height: 2px; background: var(--sky-dark); border-radius: 1px; }
        .hp-section-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.9rem, 3vw, 2.6rem); font-weight: 700; color: var(--navy); line-height: 1.2; letter-spacing: -0.02em; margin: 0 0 1.25rem; }
        .hp-about-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.75; margin-bottom: 2rem; }
        .hp-about-checks { display: grid; grid-template-columns: 1fr 1fr; gap: 0.85rem; margin-bottom: 2rem; }
        .hp-check { display: flex; align-items: center; gap: 0.6rem; font-size: 0.875rem; font-weight: 500; color: var(--navy); }
        .hp-check-icon { width: 22px; height: 22px; border-radius: 50%; background: #e8f4fc; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .hp-check-icon i { color: var(--sky-dark); font-size: 0.65rem; }
        .hp-about-img-wrap { position: relative; border-radius: 20px; overflow: hidden; box-shadow: 0 24px 64px rgba(10,37,64,0.14); }
        .hp-about-img-wrap img { width: 100%; height: 520px; object-fit: cover; display: block; }
        .hp-about-badge { position: absolute; bottom: 2rem; left: 2rem; background: var(--navy); border-radius: 14px; padding: 1.1rem 1.4rem; display: flex; align-items: center; gap: 0.85rem; box-shadow: 0 8px 32px rgba(10,37,64,0.3); }
        .hp-about-badge-icon { width: 44px; height: 44px; border-radius: 10px; background: var(--sky); display: flex; align-items: center; justify-content: center; color: var(--navy); font-size: 1.1rem; flex-shrink: 0; }
        .hp-about-badge-text strong { display: block; color: #fff; font-size: 1.1rem; font-weight: 700; font-family: 'Cormorant Garamond', serif; }
        .hp-about-badge-text span { color: rgba(255,255,255,0.6); font-size: 0.78rem; }

        /* SERVICES */
        .hp-services { background: var(--cream); padding: 6rem 1.5rem; }
        .hp-services-inner { max-width: 1280px; margin: 0 auto; }
        .hp-services-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 3rem; gap: 2rem; }
        .hp-services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .hp-service-card { background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid var(--border); transition: transform 0.3s, box-shadow 0.3s; }
        .hp-service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(10,37,64,0.10); }
        .hp-service-card:hover .hp-service-img img { transform: scale(1.06); }
        .hp-service-img { height: 200px; overflow: hidden; position: relative; }
        .hp-service-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; display: block; }
        .hp-service-img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,37,64,0.4) 0%, transparent 60%); }
        .hp-service-icon { position: absolute; bottom: 1rem; left: 1rem; width: 40px; height: 40px; border-radius: 10px; background: var(--sky); display: flex; align-items: center; justify-content: center; color: var(--navy); font-size: 0.9rem; }
        .hp-service-body { padding: 1.4rem; }
        .hp-service-title { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 700; color: var(--navy); margin: 0 0 0.5rem; }
        .hp-service-desc { font-size: 0.83rem; color: var(--muted); line-height: 1.6; margin: 0 0 1rem; }
        .hp-service-link { font-size: 0.8rem; font-weight: 600; color: var(--sky-dark); text-decoration: none; display: flex; align-items: center; gap: 0.3rem; transition: gap 0.2s; }
        .hp-service-link:hover { gap: 0.6rem; color: var(--navy); }

        /* TESTIMONIALS */
        .hp-testimonials { background: var(--navy); padding: 6rem 1.5rem; position: relative; overflow: hidden; }
        .hp-testimonials::before { content: '"'; position: absolute; top: -2rem; left: 5%; font-family: 'Cormorant Garamond', serif; font-size: 22rem; color: rgba(255,255,255,0.03); line-height: 1; pointer-events: none; user-select: none; }
        .hp-testimonials-inner { max-width: 1280px; margin: 0 auto; }
        .hp-testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 3rem; }
        .hp-testi-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09); border-radius: 16px; padding: 2rem; transition: background 0.3s, transform 0.3s; }
        .hp-testi-card:hover { background: rgba(255,255,255,0.08); transform: translateY(-4px); }
        .hp-testi-stars { display: flex; gap: 0.2rem; margin-bottom: 1rem; }
        .hp-testi-stars i { color: #fbbf24; font-size: 0.85rem; }
        .hp-testi-text { font-size: 0.9rem; color: rgba(255,255,255,0.72); line-height: 1.7; margin: 0 0 1.5rem; font-style: italic; }
        .hp-testi-author { display: flex; align-items: center; gap: 0.85rem; }
        .hp-testi-avatar { width: 42px; height: 42px; border-radius: 50%; background: var(--sky); display: flex; align-items: center; justify-content: center; color: var(--navy); font-weight: 700; font-size: 1rem; flex-shrink: 0; font-family: 'Cormorant Garamond', serif; }
        .hp-testi-name { color: #fff; font-weight: 600; font-size: 0.9rem; margin: 0; }
        .hp-testi-role { color: rgba(255,255,255,0.4); font-size: 0.75rem; margin: 0; }

        /* TEAM */
        .hp-team { background: #fff; padding: 6rem 1.5rem; }
        .hp-team-inner { max-width: 1280px; margin: 0 auto; }
        .hp-team-header { display: grid; grid-template-columns: 1fr 2fr; gap: 4rem; align-items: center; margin-bottom: 3.5rem; }
        .hp-team-intro-title { font-family: 'Cormorant Garamond', serif; font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1.2; margin: 0.5rem 0 0; }
        .hp-team-intro-desc { font-size: 0.9rem; color: var(--muted); line-height: 1.75; margin: 0; }

        /* Skeleton loader */
        .hp-team-skeleton { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .hp-skeleton-card { border-radius: 16px; overflow: hidden; }
        .hp-skeleton-img { height: 260px; background: linear-gradient(90deg, #e8eef4 25%, #f5f8fc 50%, #e8eef4 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
        .hp-skeleton-body { padding: 1.25rem; background: #f8fafd; }
        .hp-skeleton-line { height: 14px; border-radius: 4px; background: linear-gradient(90deg, #e8eef4 25%, #f5f8fc 50%, #e8eef4 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; margin-bottom: 0.6rem; }
        .hp-skeleton-line.short { width: 60%; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        /* Empty state */
        .hp-team-empty { text-align: center; padding: 3rem 1rem; color: var(--muted); }
        .hp-team-empty i { font-size: 2.5rem; margin-bottom: 1rem; color: var(--border); display: block; }


        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .hp-services-grid, .hp-team-skeleton { grid-template-columns: repeat(2, 1fr); }
          .hp-testimonials-grid { grid-template-columns: repeat(2, 1fr); }
          .hp-about-inner { grid-template-columns: 1fr; gap: 3rem; }
          .hp-about-img-wrap img { height: 360px; }
          .hp-team-header { grid-template-columns: 1fr; gap: 1rem; }
        }
        @media (max-width: 768px) {
          .hp-stats-inner { grid-template-columns: repeat(2, 1fr); }
          .hp-banner-inner, .hp-services-grid, .hp-testimonials-grid, .hp-team-skeleton { grid-template-columns: 1fr; }
          .hp-services-header { flex-direction: column; align-items: flex-start; }
          .hp-hero-content { padding: 0 5%; }
          .hp-hero-arrow { display: none; }
        }
      `}</style>

      <div className="hp">
        {/* ── HERO ── */}
        <section className="hp-hero">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`hp-hero-slide${i === activeSlide ? " active" : ""}`}
            >
              <img src={slide.img} alt={slide.headline} />
              <div className="hp-hero-overlay"></div>
            </div>
          ))}
          <div className="hp-hero-content">
            <div className="hp-hero-eyebrow">MediCare Advanced Dentistry</div>
            <h1 className="hp-hero-title">{slides[activeSlide].headline}</h1>
            <p className="hp-hero-sub">{slides[activeSlide].sub}</p>
            <div className="hp-hero-actions">
              <Link to="/appointment" className="hp-btn-primary">
                <i className="fas fa-calendar-plus"></i> Book Appointment
              </Link>
              <Link to="/about" className="hp-btn-outline">
                <i className="fas fa-play-circle"></i> Our Story
              </Link>
            </div>
          </div>
          <div className="hp-hero-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`hp-dot${i === activeSlide ? " active" : ""}`}
                onClick={() => setActiveSlide(i)}
              />
            ))}
          </div>
          <button
            className="hp-hero-arrow prev"
            onClick={() =>
              setActiveSlide((activeSlide - 1 + slides.length) % slides.length)
            }
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button
            className="hp-hero-arrow next"
            onClick={() => setActiveSlide((activeSlide + 1) % slides.length)}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </section>

        {/* ── STATS ── */}
        <section className="hp-stats">
          <div className="hp-stats-inner">
            {stats.map((s, i) => (
              <div
                key={i}
                className="hp-stat reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="hp-stat-num">{s.num}</div>
                <div className="hp-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── BANNER ── */}
        <section className="hp-banner">
          <div className="hp-banner-inner">
            <div className="hp-banner-card hours reveal delay-1">
              <h3 className="hp-banner-card-title">
                <i className="far fa-clock"></i> Opening Hours
              </h3>
              {hours.map((h, i) => (
                <div key={i} className="hp-hours-row">
                  <span className="day">{h.day}</span>
                  <span className="time">{h.time}</span>
                </div>
              ))}
              <Link to="/appointment" className="hp-banner-appt-btn">
                <i className="fas fa-calendar-check"></i> Book a Slot
              </Link>
            </div>
            <div className="hp-banner-card cta reveal delay-2">
              <h3 className="hp-banner-card-title">
                <i className="fas fa-phone-alt"></i> Need Urgent Help?
              </h3>
              <p className="hp-cta-desc">
                Dental emergencies don't wait. Our specialists are available for
                urgent consultations throughout the week. Call us anytime.
              </p>
              <div className="hp-cta-phone">+91 98874 56321</div>
              <Link
                to="/contact"
                className="hp-banner-appt-btn"
                style={{
                  marginTop: "1.25rem",
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                }}
              >
                <i className="fas fa-envelope"></i> Send a Message
              </Link>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="hp-about">
          <div className="hp-about-inner">
            <div className="reveal">
              <p className="hp-section-eyebrow">About MediCare</p>
              <h2 className="hp-section-title">
                The Dental Clinic That Puts You First
              </h2>
              <p className="hp-about-desc">
                With over 18 years of clinical excellence, MediCare brings
                together world-class dental technology and a deeply
                patient-centred approach. Every smile we craft is built on
                trust, precision, and genuine care.
              </p>
              <div className="hp-about-checks">
                {[
                  "Award Winning Practice",
                  "ISO Certified Facility",
                  "24/7 Emergency Care",
                  "Pain-Free Treatments",
                  "Experienced Specialists",
                  "Transparent Pricing",
                ].map((item, i) => (
                  <div key={i} className="hp-check">
                    <div className="hp-check-icon">
                      <i className="fas fa-check"></i>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="hp-btn-primary"
                style={{ width: "fit-content" }}
              >
                <i className="fas fa-arrow-right"></i> Learn More About Us
              </Link>
            </div>
            <div className="hp-about-img-wrap reveal delay-2">
              <img
                src={require("../Assets/img/about.jpg")}
                alt="About MediCare"
              />
              <div className="hp-about-badge">
                <div className="hp-about-badge-icon">
                  <i className="fas fa-award"></i>
                </div>
                <div className="hp-about-badge-text">
                  <strong>18+ Years</strong>
                  <span>of Dental Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="hp-services">
          <div className="hp-services-inner">
            <div className="hp-services-header reveal">
              <div>
                <p className="hp-section-eyebrow">What We Offer</p>
                <h2 className="hp-section-title" style={{ margin: 0 }}>
                  Our Dental Services
                </h2>
              </div>
              <Link
                to="/service"
                className="hp-btn-primary"
                style={{ flexShrink: 0 }}
              >
                View All Services <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
            <div className="hp-services-grid">
              {services.map((svc, i) => (
                <div
                  key={i}
                  className={`hp-service-card reveal delay-${(i % 3) + 1}`}
                >
                  <div className="hp-service-img">
                    <img src={svc.img} alt={svc.title} />
                    <div className="hp-service-img-overlay"></div>
                    <div className="hp-service-icon">
                      <i className={svc.icon}></i>
                    </div>
                  </div>
                  <div className="hp-service-body">
                    <h4 className="hp-service-title">{svc.title}</h4>
                    <p className="hp-service-desc">{svc.desc}</p>
                    <Link to="/service" className="hp-service-link">
                      Learn more <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="hp-testimonials">
          <div className="hp-testimonials-inner">
            <div className="reveal">
              <p className="hp-section-eyebrow" style={{ color: "var(--sky)" }}>
                Patient Stories
              </p>
              <h2 className="hp-section-title" style={{ color: "#fff" }}>
                What Our Patients Say
              </h2>
            </div>
            <div className="hp-testimonials-grid">
              {testimonials.map((t, i) => (
                <div key={i} className={`hp-testi-card reveal delay-${i + 1}`}>
                  <div className="hp-testi-stars">
                    {[...Array(t.rating)].map((_, j) => (
                      <i key={j} className="fas fa-star"></i>
                    ))}
                  </div>
                  <p className="hp-testi-text">"{t.text}"</p>
                  <div className="hp-testi-author">
                    <div className="hp-testi-avatar">{t.name[0]}</div>
                    <div>
                      <p className="hp-testi-name">{t.name}</p>
                      <p className="hp-testi-role">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TEAM ── */}
        <section className="hp-team">
          <div className="hp-team-inner">
            <div className="hp-team-header">
              <div className="reveal">
                <p className="hp-section-eyebrow">Our Specialists</p>
                <h2 className="hp-team-intro-title">
                  Meet Our Expert Dentists
                </h2>
              </div>
              <p className="hp-team-intro-desc reveal delay-2">
                Our board-certified dental specialists bring decades of combined
                experience across every branch of dentistry — from cosmetic
                smile design to complex oral surgery.
              </p>
            </div>

            {doctorsLoading ? (
              /* Shimmer skeleton while fetching */
              <div className="hp-team-skeleton">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="hp-skeleton-card">
                    <div className="hp-skeleton-img"></div>
                    <div className="hp-skeleton-body">
                      <div className="hp-skeleton-line"></div>
                      <div className="hp-skeleton-line short"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : doctors.length > 0 ? (
              /* ✅ Pass fetched doctors as `prod` prop — this is the fix */
              <div className="row g-4">
                <TeamBox prod={doctors} />
              </div>
            ) : (
              <div className="hp-team-empty">
                <i className="fas fa-user-md"></i>
                <p>No doctors found. Please check back soon.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default Index;
