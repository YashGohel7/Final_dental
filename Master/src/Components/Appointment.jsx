import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useRazorpay from "react-razorpay";
import {
  createAppointment,
  getDoctorsBySpecialist,
  verifyAppointmentPayment,
} from "../services/appointmentService";
import { SPECIALIZATIONS } from "../constants/specializations";

const Swal = require("sweetalert2");

const Appointment = () => {
  const Razorpay = useRazorpay();
  const navigate = useNavigate();

  const [DoctorList, setDoctorList] = useState([]);
  const [Specialist, setSpecialist] = useState("");
  const [DoctorId, setDoctorId] = useState("");
  const [date, setdate] = useState("");
  const [time, settime] = useState("");
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Description, setDescription] = useState("");
  const [CustomerNumber, setCustomerNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1 = personal, 2 = appointment

  const getDoctorFromSpecialist = async (e) => {
    e.preventDefault();
    const value = e.target.value;
    setSpecialist(value);
    setDoctorId("");
    setDoctorList([]);
    try {
      const doctors = await getDoctorsBySpecialist(value);
      if (!doctors || doctors.length === 0) {
        Swal.fire({
          icon: "info",
          title: "No Doctors Available",
          text: `There are currently no doctors available for ${value}. Please try another specialization.`,
          confirmButtonColor: "#0a7bbf",
        });
        return;
      }
      setDoctorList(doctors);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      Swal.fire({
        icon: "warning",
        title: "Error fetching doctors",
        showConfirmButton: true,
      });
    }
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();
    if (
      !Name ||
      !Description ||
      !CustomerNumber ||
      !Email ||
      !time ||
      !date ||
      !DoctorId
    ) {
      Swal.fire({
        icon: "warning",
        title: "Please fill in all fields",
        showConfirmButton: true,
      });
      return;
    }
    setLoading(true);
    try {
      const appointmentData = {
        name: Name,
        date,
        time,
        email: Email,
        doctorId: DoctorId,
        description: Description,
        customerNumber: CustomerNumber,
      };
      const { appointment, orderId } = await createAppointment(appointmentData);
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: 20000,
        currency: "INR",
        order_id: orderId,
        name: Name,
        description: "Dental Appointment — ₹200 Booking Fee",
        handler: async function (res) {
          try {
            await verifyAppointmentPayment({
              razorpay_order_id: res.razorpay_order_id,
              razorpay_payment_id: res.razorpay_payment_id,
              razorpay_signature: res.razorpay_signature,
              appointmentId: appointment._id,
            });
            Swal.fire({
              icon: "success",
              title: "Appointment Booked!",
              showConfirmButton: false,
              timer: 2000,
            });
            setTimeout(() => navigate("/resentappointment"), 2000);
          } catch {
            Swal.fire({
              icon: "error",
              title: "Payment verification failed",
              showConfirmButton: true,
            });
          }
        },
        prefill: { name: Name, email: Email, contact: CustomerNumber },
        notes: { address: "Dental Clinic" },
        theme: { color: "#0a7bbf" },
      };
      const rzp1 = new Razorpay(options);
      rzp1.open();
    } catch (err) {
      Swal.fire({
        icon: "warning",
        title: err.response?.data?.message || "Failed to book appointment",
        showConfirmButton: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const specialistOptions = SPECIALIZATIONS.map((s) => ({
    value: s.label,
    label: s.label,
    icon: s.icon,
  }));

  const timeSlots = [
    {
      value: "Morning",
      label: "Morning",
      sub: "8:00 am – 12:00 pm",
      icon: "fas fa-sun",
    },
    {
      value: "AfterNoon",
      label: "Afternoon",
      sub: "12:00 pm – 4:00 pm",
      icon: "fas fa-cloud-sun",
    },
    {
      value: "Evening",
      label: "Evening",
      sub: "4:00 pm – 7:00 pm",
      icon: "fas fa-moon",
    },
  ];

  const whyUs = [
    {
      icon: "fas fa-certificate",
      title: "Certified Specialists",
      desc: "All our doctors are board-certified with 10+ years of experience.",
    },
    {
      icon: "fas fa-rupee-sign",
      title: "Transparent Pricing",
      desc: "No hidden fees. ₹200 booking fee is fully adjusted in treatment cost.",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Secure Payments",
      desc: "All payments are processed securely via Razorpay with 256-bit encryption.",
    },
    {
      icon: "fas fa-clock",
      title: "Flexible Timings",
      desc: "Morning, afternoon, and evening slots available Monday through Sunday.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .ap { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ap-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; text-align: center;
          position: relative; overflow: hidden;
        }
        .ap-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .ap-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .ap-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 1rem; position: relative;
        }
        .ap-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem); font-weight: 700;
          color: #fff; margin: 0 0 1rem; letter-spacing: -0.02em; position: relative;
        }
        .ap-breadcrumb { display: flex; align-items: center; justify-content: center; gap: 0.5rem; position: relative; }
        .ap-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ap-breadcrumb a:hover { color: #fff; }
        .ap-breadcrumb a.active { color: var(--sky); }
        .ap-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Main layout ── */
        .ap-main { background: var(--cream); padding: 4rem 1.5rem 6rem; }
        .ap-main-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1.15fr; gap: 3.5rem; align-items: start;
        }

        /* ── Left panel ── */
        .ap-info-panel { background: var(--navy); border-radius: 20px; padding: 2.5rem; }
        .ap-eyebrow {
          font-size: 0.74rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--sky);
          display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.85rem;
        }
        .ap-eyebrow::before { content: ''; width: 24px; height: 2px; background: var(--sky); border-radius: 1px; }
        .ap-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.9rem; font-weight: 700; color: #fff;
          line-height: 1.2; margin: 0 0 0.85rem;
        }
        .ap-panel-desc {
          font-size: 0.875rem; color: rgba(255,255,255,0.5);
          line-height: 1.75; margin-bottom: 2rem;
        }

        /* Why us cards */
        .ap-why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem; }
        .ap-why-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px; padding: 1.1rem;
          transition: background 0.2s;
        }
        .ap-why-card:hover { background: rgba(79,195,247,0.08); }
        .ap-why-icon {
          width: 36px; height: 36px; border-radius: 9px;
          background: rgba(79,195,247,0.15);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 0.85rem; margin-bottom: 0.7rem;
        }
        .ap-why-title { font-size: 0.82rem; font-weight: 700; color: #fff; margin: 0 0 0.3rem; }
        .ap-why-desc { font-size: 0.76rem; color: rgba(255,255,255,0.4); line-height: 1.55; margin: 0; }

        /* Fee badge */
        .ap-fee-badge {
          background: rgba(79,195,247,0.1); border: 1px solid rgba(79,195,247,0.2);
          border-radius: 12px; padding: 1.1rem 1.25rem;
          display: flex; align-items: center; gap: 1rem;
        }
        .ap-fee-icon {
          width: 44px; height: 44px; border-radius: 11px;
          background: var(--sky); display: flex; align-items: center;
          justify-content: center; color: var(--navy); font-size: 1.1rem; flex-shrink: 0;
        }
        .ap-fee-label { font-size: 0.72rem; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.1rem; }
        .ap-fee-amount { font-family: 'Cormorant Garamond', serif; font-size: 1.6rem; font-weight: 700; color: #fff; line-height: 1; }
        .ap-fee-note { font-size: 0.72rem; color: rgba(255,255,255,0.35); margin-top: 0.15rem; }

        /* ── Form card ── */
        .ap-form-card {
          background: #fff; border-radius: 20px;
          box-shadow: 0 8px 48px rgba(10,37,64,0.09), 0 2px 8px rgba(10,37,64,0.04);
          overflow: hidden;
        }

        /* Step tabs */
        .ap-steps {
          display: grid; grid-template-columns: 1fr 1fr;
          border-bottom: 1px solid var(--border);
        }
        .ap-step-tab {
          padding: 1.25rem 1.5rem; display: flex; align-items: center; gap: 0.75rem;
          cursor: pointer; transition: background 0.2s; border: none; background: transparent;
          font-family: 'DM Sans', sans-serif;
        }
        .ap-step-tab:first-child { border-right: 1px solid var(--border); }
        .ap-step-tab.active { background: #f0f7ff; }
        .ap-step-num {
          width: 28px; height: 28px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.78rem; font-weight: 700; flex-shrink: 0;
          background: var(--border); color: var(--muted);
          transition: background 0.2s, color 0.2s;
        }
        .ap-step-tab.active .ap-step-num,
        .ap-step-tab.done .ap-step-num {
          background: var(--navy); color: #fff;
        }
        .ap-step-tab.done .ap-step-num { background: #16a34a; }
        .ap-step-label { font-size: 0.82rem; font-weight: 600; color: var(--muted); line-height: 1.2; }
        .ap-step-tab.active .ap-step-label { color: var(--navy); }
        .ap-step-sub { font-size: 0.7rem; font-weight: 400; color: var(--muted); display: block; }

        /* Form body */
        .ap-form-body { padding: 2rem 2rem 1.5rem; }
        .ap-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem; font-weight: 700; color: var(--navy); margin: 0 0 0.25rem;
        }
        .ap-form-sub { font-size: 0.82rem; color: var(--muted); margin: 0 0 1.75rem; }

        /* Specialist selector chips */
        .ap-specialist-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.25rem;
          max-height: 260px;
          overflow-y: auto;
          padding-right: 0.25rem;
        }
        .ap-specialist-grid::-webkit-scrollbar { width: 4px; }
        .ap-specialist-grid::-webkit-scrollbar-track { background: #f0f4f8; border-radius: 4px; }
        .ap-specialist-grid::-webkit-scrollbar-thumb { background: #c5d5e5; border-radius: 4px; }
        .ap-specialist-chip {
          border: 1.5px solid var(--border); border-radius: 11px;
          padding: 0.85rem 0.6rem; text-align: center; cursor: pointer;
          transition: all 0.2s; background: #f8fafd;
        }
        .ap-specialist-chip:hover { border-color: var(--sky); background: #edf6fc; }
        .ap-specialist-chip.active { border-color: var(--sky-dark); background: #e0f2fe; }
        .ap-specialist-chip i { display: block; color: var(--sky-dark); font-size: 1.1rem; margin-bottom: 0.4rem; }
        .ap-specialist-chip span { font-size: 0.75rem; font-weight: 600; color: var(--navy); }

        /* Field */
        .ap-field { display: flex; flex-direction: column; margin-bottom: 1rem; }
        .ap-field label {
          font-size: 0.72rem; font-weight: 700; color: var(--text);
          letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 0.4rem;
        }
        .ap-input-wrap { position: relative; }
        .ap-input-wrap .fi {
          position: absolute; left: 1rem; top: 50%;
          transform: translateY(-50%); color: #9eb3c2; font-size: 0.8rem; pointer-events: none;
        }
        .ap-input {
          width: 100%; height: 50px;
          border: 1.5px solid var(--border); border-radius: 10px;
          padding: 0 1rem 0 2.6rem;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          color: var(--navy); background: #f8fafd;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none; box-sizing: border-box; appearance: none;
        }
        .ap-input::placeholder { color: #b0c2cf; }
        .ap-input:focus { border-color: var(--sky); background: #fff; box-shadow: 0 0 0 3px rgba(79,195,247,0.12); }

        .ap-textarea {
          width: 100%; min-height: 90px;
          border: 1.5px solid var(--border); border-radius: 10px;
          padding: 0.85rem 1rem 0.85rem 2.6rem;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          color: var(--navy); background: #f8fafd; resize: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          outline: none; box-sizing: border-box; line-height: 1.6;
        }
        .ap-textarea::placeholder { color: #b0c2cf; }
        .ap-textarea:focus { border-color: var(--sky); background: #fff; box-shadow: 0 0 0 3px rgba(79,195,247,0.12); }

        .ap-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

        /* Doctor select */
        .ap-doctor-select {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 0.6rem;
          margin-top: 0.4rem;
        }
        .ap-doctor-chip {
          border: 1.5px solid var(--border); border-radius: 10px;
          padding: 0.65rem 0.75rem; cursor: pointer; transition: all 0.2s;
          background: #f8fafd; text-align: center;
        }
        .ap-doctor-chip:hover { border-color: var(--sky); background: #edf6fc; }
        .ap-doctor-chip.active { border-color: var(--sky-dark); background: #e0f2fe; }
        .ap-doctor-chip-name { font-size: 0.8rem; font-weight: 600; color: var(--navy); }
        .ap-doctor-chip-spec { font-size: 0.68rem; color: var(--muted); }

        /* Time slots */
        .ap-time-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin-top: 0.4rem; }
        .ap-time-slot {
          border: 1.5px solid var(--border); border-radius: 11px;
          padding: 0.85rem 0.6rem; text-align: center; cursor: pointer;
          transition: all 0.2s; background: #f8fafd;
        }
        .ap-time-slot:hover { border-color: var(--sky); background: #edf6fc; }
        .ap-time-slot.active { border-color: var(--sky-dark); background: #e0f2fe; }
        .ap-time-slot i { display: block; color: var(--sky-dark); font-size: 1rem; margin-bottom: 0.35rem; }
        .ap-time-slot-label { font-size: 0.8rem; font-weight: 700; color: var(--navy); }
        .ap-time-slot-sub { font-size: 0.68rem; color: var(--muted); margin-top: 0.15rem; }

        /* Nav buttons */
        .ap-form-footer {
          padding: 1.25rem 2rem 2rem;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          border-top: 1px solid var(--border);
        }
        .ap-btn-back {
          display: inline-flex; align-items: center; gap: 0.45rem;
          background: transparent; color: var(--muted); font-weight: 600;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          padding: 0.75rem 1.25rem; border-radius: 10px;
          border: 1.5px solid var(--border); cursor: pointer;
          transition: all 0.2s;
        }
        .ap-btn-back:hover { border-color: var(--navy); color: var(--navy); }
        .ap-btn-next {
          flex: 1; max-width: 240px; height: 50px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #fff; border: none; border-radius: 10px;
          font-size: 0.95rem; font-weight: 700; font-family: 'DM Sans', sans-serif;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          gap: 0.5rem; transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(10,37,64,0.2);
        }
        .ap-btn-next:hover:not(:disabled) { opacity: 0.9; box-shadow: 0 6px 24px rgba(10,37,64,0.28); transform: translateY(-1px); }
        .ap-btn-next:disabled { opacity: 0.6; cursor: not-allowed; }
        .ap-btn-next .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff; border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Trust row */
        .ap-form-trust {
          display: flex; align-items: center; justify-content: center; gap: 1.25rem; flex-wrap: wrap;
          padding: 0 2rem 1.5rem;
        }
        .ap-trust-item { display: flex; align-items: center; gap: 0.35rem; font-size: 0.75rem; color: var(--muted); }
        .ap-trust-item i { color: var(--sky-dark); font-size: 0.7rem; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .ap-main-inner { grid-template-columns: 1fr; }
          .ap-why-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .ap-specialist-grid { grid-template-columns: 1fr 1fr; }
          .ap-grid-2 { grid-template-columns: 1fr; }
          .ap-time-slots { grid-template-columns: 1fr; }
          .ap-why-grid { grid-template-columns: 1fr; }
          .ap-form-body { padding: 1.5rem; }
          .ap-form-footer { padding: 1rem 1.5rem 1.5rem; }
        }
      `}</style>

      <div className="ap">
        {/* ── Hero ── */}
        <div className="ap-hero">
          <div className="ap-hero-eyebrow">MediCare</div>
          <h1 className="ap-hero-title">Book Appointment</h1>
          <div className="ap-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/appointment" className="active">
              Appointment
            </Link>
          </div>
        </div>

        {/* ── Main ── */}
        <section className="ap-main">
          <div className="ap-main-inner">
            {/* ── Left: Info panel ── */}
            <div className="ap-info-panel">
              <p className="ap-eyebrow">Why Choose Us</p>
              <h2 className="ap-panel-title">
                A Certified & Award-Winning Dental Clinic You Can Trust
              </h2>
              <p className="ap-panel-desc">
                Booking with MediCare means you're in the hands of specialists
                who care deeply about your comfort and outcomes. Your ₹200
                booking fee is fully adjusted against your treatment cost — no
                extra charges.
              </p>

              <div className="ap-why-grid">
                {whyUs.map((w, i) => (
                  <div key={i} className="ap-why-card">
                    <div className="ap-why-icon">
                      <i className={w.icon}></i>
                    </div>
                    <p className="ap-why-title">{w.title}</p>
                    <p className="ap-why-desc">{w.desc}</p>
                  </div>
                ))}
              </div>

              <div className="ap-fee-badge">
                <div className="ap-fee-icon">
                  <i className="fas fa-rupee-sign"></i>
                </div>
                <div>
                  <div className="ap-fee-label">Consultation Booking Fee</div>
                  <div className="ap-fee-amount">₹200</div>
                  <div className="ap-fee-note">
                    Fully adjusted against treatment cost
                  </div>
                </div>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div className="ap-form-card">
              {/* Step tabs */}
              <div className="ap-steps">
                <button
                  type="button"
                  className={`ap-step-tab${step === 1 ? " active" : step > 1 ? " done" : ""}`}
                  onClick={() => setStep(1)}
                >
                  <div className="ap-step-num">
                    {step > 1 ? (
                      <i
                        className="fas fa-check"
                        style={{ fontSize: "0.7rem" }}
                      ></i>
                    ) : (
                      "1"
                    )}
                  </div>
                  <div className="ap-step-label">
                    Personal Info
                    <span className="ap-step-sub">Name, email, phone</span>
                  </div>
                </button>
                <button
                  type="button"
                  className={`ap-step-tab${step === 2 ? " active" : ""}`}
                  onClick={() => {
                    if (Name && Email && CustomerNumber) setStep(2);
                  }}
                >
                  <div className="ap-step-num">2</div>
                  <div className="ap-step-label">
                    Appointment Details
                    <span className="ap-step-sub">Doctor, date, time</span>
                  </div>
                </button>
              </div>

              <form onSubmit={HandleSubmit}>
                {/* ── Step 1: Personal Info ── */}
                {step === 1 && (
                  <div className="ap-form-body">
                    <h3 className="ap-form-title">Personal Information</h3>
                    <p className="ap-form-sub">
                      Tell us about yourself so we can prepare for your visit.
                    </p>

                    <div className="ap-field">
                      <label>Full Name</label>
                      <div className="ap-input-wrap">
                        <i className="fas fa-user fi"></i>
                        <input
                          type="text"
                          className="ap-input"
                          placeholder="John Doe"
                          value={Name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="ap-grid-2">
                      <div className="ap-field" style={{ marginBottom: 0 }}>
                        <label>Email Address</label>
                        <div className="ap-input-wrap">
                          <i className="far fa-envelope fi"></i>
                          <input
                            type="email"
                            className="ap-input"
                            placeholder="you@example.com"
                            value={Email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="ap-field" style={{ marginBottom: 0 }}>
                        <label>Phone Number</label>
                        <div className="ap-input-wrap">
                          <i className="fas fa-phone fi"></i>
                          <input
                            type="number"
                            className="ap-input"
                            placeholder="+91 98765 43210"
                            value={CustomerNumber}
                            onChange={(e) => setCustomerNumber(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="ap-field" style={{ marginTop: "1rem" }}>
                      <label>Describe Your Concern</label>
                      <div className="ap-input-wrap">
                        <i
                          className="fas fa-comment-alt fi"
                          style={{ top: "1rem", transform: "none" }}
                        ></i>
                        <textarea
                          className="ap-textarea"
                          placeholder="Briefly describe your dental concern or symptoms…"
                          value={Description}
                          onChange={(e) => setDescription(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Step 2: Appointment ── */}
                {step === 2 && (
                  <div className="ap-form-body">
                    <h3 className="ap-form-title">Appointment Details</h3>
                    <p className="ap-form-sub">
                      Choose your specialist, doctor, date, and preferred time
                      slot.
                    </p>

                    <div className="ap-field">
                      <label>Select Specialist</label>
                      <div className="ap-specialist-grid">
                        {specialistOptions.map((s, i) => (
                          <div
                            key={i}
                            className={`ap-specialist-chip${Specialist === s.value ? " active" : ""}`}
                            onClick={() => {
                              const fakeEvent = {
                                preventDefault: () => {},
                                target: { value: s.value },
                              };
                              getDoctorFromSpecialist(fakeEvent);
                            }}
                          >
                            <i className={s.icon}></i>
                            <span>{s.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {DoctorList.length > 0 && (
                      <div className="ap-field">
                        <label>Choose Doctor</label>
                        <div className="ap-doctor-select">
                          {DoctorList.map((doc, i) => (
                            <div
                              key={i}
                              className={`ap-doctor-chip${DoctorId === doc._id ? " active" : ""}`}
                              onClick={() => setDoctorId(doc._id)}
                            >
                              <div className="ap-doctor-chip-name">
                                Dr. {doc.fullName}
                              </div>
                              <div className="ap-doctor-chip-spec">
                                {Specialist}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="ap-field">
                      <label>Appointment Date</label>
                      <div className="ap-input-wrap">
                        <i className="fas fa-calendar fi"></i>
                        <input
                          type="date"
                          className="ap-input"
                          value={date}
                          min={new Date().toISOString().split("T")[0]}
                          onChange={(e) => setdate(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="ap-field" style={{ marginBottom: 0 }}>
                      <label>Preferred Time Slot</label>
                      <div className="ap-time-slots">
                        {timeSlots.map((ts, i) => (
                          <div
                            key={i}
                            className={`ap-time-slot${time === ts.value ? " active" : ""}`}
                            onClick={() => settime(ts.value)}
                          >
                            <i className={ts.icon}></i>
                            <div className="ap-time-slot-label">{ts.label}</div>
                            <div className="ap-time-slot-sub">{ts.sub}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer nav */}
                <div className="ap-form-footer">
                  {step === 2 ? (
                    <button
                      type="button"
                      className="ap-btn-back"
                      onClick={() => setStep(1)}
                    >
                      <i className="fas fa-arrow-left"></i> Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step === 1 ? (
                    <button
                      type="button"
                      className="ap-btn-next"
                      onClick={() => {
                        if (
                          !Name ||
                          !Email ||
                          !CustomerNumber ||
                          !Description
                        ) {
                          Swal.fire({
                            icon: "warning",
                            title: "Please fill in all fields",
                            showConfirmButton: true,
                          });
                          return;
                        }
                        setStep(2);
                      }}
                    >
                      Continue <i className="fas fa-arrow-right"></i>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="ap-btn-next"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <div className="spinner"></div> Processing…
                        </>
                      ) : (
                        <>
                          <i className="fas fa-lock"></i> Pay ₹200 & Book
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="ap-form-trust">
                  <div className="ap-trust-item">
                    <i className="fas fa-lock"></i>
                    <span>Secure payment via Razorpay</span>
                  </div>
                  <div className="ap-trust-item">
                    <i className="fas fa-undo"></i>
                    <span>Fee adjusted in treatment</span>
                  </div>
                  <div className="ap-trust-item">
                    <i className="fas fa-shield-alt"></i>
                    <span>256-bit encryption</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Appointment;
