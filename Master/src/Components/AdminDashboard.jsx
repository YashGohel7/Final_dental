import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllAppointments } from "../services/appointmentService";
import { getAllContacts } from "../services/contactService";
const Swal = require("sweetalert2");

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    successfulPayments: 0,
    totalContacts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);

  // Get admin name from localStorage
  const adminName = (() => {
    try {
      const u = JSON.parse(localStorage.getItem("userdetails"));
      return u?.fullName || "Admin";
    } catch {
      return "Admin";
    }
  })();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [appointmentData, contactData] = await Promise.all([
        getAllAppointments(),
        getAllContacts(localStorage.getItem("userToken")),
      ]);
      setAppointments(appointmentData);
      setContacts(contactData);
      setStats({
        totalAppointments: appointmentData.length,
        pendingAppointments: appointmentData.filter(
          (a) => a.paymentStatus === "Pending",
        ).length,
        successfulPayments: appointmentData.filter(
          (a) => a.paymentStatus === "Success",
        ).length,
        totalContacts: contactData.length,
      });
      setLoading(false);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error loading dashboard data",
        text: "Please try again later",
      });
    }
  };

  const getPaymentBadge = (status) => {
    if (status === "Success")
      return { bg: "#dcfce7", color: "#16a34a", icon: "fas fa-check-circle" };
    if (status === "Failed")
      return { bg: "#fee2e2", color: "#dc2626", icon: "fas fa-times-circle" };
    return { bg: "#fef9c3", color: "#ca8a04", icon: "fas fa-hourglass-half" };
  };

  const getTimeIcon = (t) => {
    if (t === "Morning") return "fas fa-sun";
    if (t === "AfterNoon") return "fas fa-cloud-sun";
    if (t === "Evening") return "fas fa-moon";
    return "fas fa-clock";
  };

  if (loading) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
          .ad-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .ad-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .ad-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="ad-loading">
          <div className="ad-spinner"></div>
          <p>Loading dashboard…</p>
        </div>
      </>
    );
  }

  const statCards = [
    {
      icon: "fas fa-calendar-check",
      label: "Total Appointments",
      value: stats.totalAppointments,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-hourglass-half",
      label: "Pending Payments",
      value: stats.pendingAppointments,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-check-circle",
      label: "Successful Payments",
      value: stats.successfulPayments,
      color: "#4ade80",
    },
    {
      icon: "fas fa-envelope",
      label: "Contact Messages",
      value: stats.totalContacts,
      color: "#c084fc",
    },
  ];

  const quickActions = [
    {
      to: "/admin/appointments",
      icon: "fas fa-calendar-alt",
      label: "Manage Appointments",
      sub: "View and edit all bookings",
      color: "#4fc3f7",
    },
    {
      to: "/admin/doctors",
      icon: "fas fa-user-md",
      label: "Manage Doctors",
      sub: "Add, edit or remove doctors",
      color: "#4ade80",
    },
    {
      to: "/admin/patients",
      icon: "fas fa-users",
      label: "Manage Patients",
      sub: "View patient records",
      color: "#fbbf24",
    },
    {
      to: "/admin/contacts",
      icon: "fas fa-envelope",
      label: "Contact Messages",
      sub: "Review incoming messages",
      color: "#c084fc",
    },
  ];

  const recentAppointments = appointments.slice(0, 10);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .ad { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ad-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .ad-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .ad-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .ad-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .ad-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .ad-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .ad-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .ad-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .ad-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ad-breadcrumb a:hover { color: #fff; }
        .ad-breadcrumb .active { color: var(--sky); }
        .ad-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .ad-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .ad-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .ad-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .ad-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ad-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .ad-stat-icon {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.05rem; flex-shrink: 0;
        }
        .ad-stat-num { font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .ad-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Main grid ── */
        .ad-grid { display: grid; grid-template-columns: 1fr 300px; gap: 2rem; align-items: start; margin-bottom: 2rem; }

        /* ── Panel ── */
        .ad-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .ad-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .ad-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .ad-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .ad-panel-count strong { color: var(--navy); }
        .ad-count-pill {
          font-size: 0.72rem; font-weight: 700; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px;
        }

        /* Appointment rows */
        .ad-appt-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        .ad-appt-row:last-child { border-bottom: none; }
        .ad-appt-row:hover { background: #fafcff; }
        .ad-appt-main {
          padding: 1rem 1.75rem;
          display: grid; grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }
        .ad-patient-name { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.1rem; }
        .ad-patient-email { font-size: 0.73rem; color: var(--muted); margin: 0; }
        .ad-doctor-name { font-size: 0.82rem; color: var(--text); font-weight: 500; margin: 0 0 0.1rem; }
        .ad-doctor-spec { font-size: 0.72rem; color: var(--muted); margin: 0; }
        .ad-time-tag {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.77rem; font-weight: 600; color: var(--text);
          background: #f0f7ff; padding: 0.25rem 0.6rem; border-radius: 7px;
        }
        .ad-time-tag i { color: var(--sky-dark); font-size: 0.68rem; }
        .ad-date-text { font-size: 0.8rem; color: var(--text); font-weight: 500; }
        .ad-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .ad-pill i { font-size: 0.62rem; }
        .ad-chevron-btn {
          width: 30px; height: 30px; border-radius: 7px; border: none;
          background: #e8f4fc; color: var(--sky-dark);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.72rem; transition: all 0.2s; flex-shrink: 0;
        }
        .ad-chevron-btn:hover { background: var(--sky-dark); color: #fff; }

        /* Expanded detail */
        .ad-appt-detail {
          padding: 0 1.75rem 1rem;
          background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .ad-detail-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding-top: 0.85rem; }
        .ad-detail-item label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.2rem; }
        .ad-detail-item span { font-size: 0.845rem; color: var(--navy); font-weight: 500; }

        /* Empty state */
        .ad-empty { text-align: center; padding: 3rem 1rem; }
        .ad-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .ad-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Sidebar ── */
        .ad-sidebar { display: flex; flex-direction: column; gap: 1.5rem; }
        .ad-sidebar-card {
          background: #fff; border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
          box-shadow: 0 4px 24px rgba(10,37,64,0.05);
        }
        .ad-sidebar-header {
          padding: 1.1rem 1.4rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; gap: 0.6rem;
        }
        .ad-sidebar-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .ad-sidebar-title { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; font-weight: 700; color: var(--navy); margin: 0; }

        /* Contact messages list */
        .ad-msg-list { padding: 0.5rem 0; }
        .ad-msg-item {
          padding: 0.75rem 1.4rem; border-bottom: 1px solid var(--border);
          transition: background 0.15s;
        }
        .ad-msg-item:last-child { border-bottom: none; }
        .ad-msg-item:hover { background: #f8fafd; }
        .ad-msg-name { font-size: 0.835rem; font-weight: 600; color: var(--navy); margin: 0 0 0.15rem; }
        .ad-msg-email { font-size: 0.72rem; color: var(--muted); margin: 0; }
        .ad-msg-empty { padding: 1.5rem 1.4rem; text-align: center; font-size: 0.84rem; color: var(--muted); }

        /* Payment breakdown */
        .ad-breakdown { padding: 1.1rem 1.4rem; display: flex; flex-direction: column; gap: 0.75rem; }
        .ad-breakdown-row { display: flex; align-items: center; justify-content: space-between; }
        .ad-breakdown-label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; color: var(--text); font-weight: 500; }
        .ad-breakdown-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .ad-breakdown-val { font-size: 0.875rem; font-weight: 700; color: var(--navy); }
        .ad-breakdown-bar-wrap { height: 6px; background: var(--border); border-radius: 3px; margin-top: 0.25rem; overflow: hidden; }
        .ad-breakdown-bar { height: 100%; border-radius: 3px; transition: width 0.6s ease; }

        /* ── Quick actions ── */
        .ad-quick-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: 2rem;
        }
        .ad-quick-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.25rem; display: flex; flex-direction: column; gap: 0.85rem;
          text-decoration: none; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
        }
        .ad-quick-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.08); border-color: var(--sky); }
        .ad-quick-icon {
          width: 44px; height: 44px; border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem;
        }
        .ad-quick-label { font-size: 0.875rem; font-weight: 700; color: var(--navy); margin: 0; }
        .ad-quick-sub { font-size: 0.73rem; color: var(--muted); margin: 0; }
        .ad-quick-arrow { margin-top: auto; color: var(--muted); font-size: 0.7rem; align-self: flex-end; transition: color 0.2s; }
        .ad-quick-card:hover .ad-quick-arrow { color: var(--sky-dark); }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .ad-grid { grid-template-columns: 1fr; }
          .ad-appt-main { grid-template-columns: 2fr 1fr 1fr 1fr auto; }
          .ad-appt-main > .ad-date-text { display: none; }
          .ad-quick-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .ad-stats { grid-template-columns: repeat(2, 1fr); }
          .ad-appt-main { grid-template-columns: 2fr 1fr 1fr auto; }
          .ad-appt-main > .ad-time-tag { display: none; }
          .ad-quick-grid { grid-template-columns: repeat(2, 1fr); }
          .ad-detail-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .ad-stats { grid-template-columns: 1fr 1fr; }
          .ad-quick-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="ad">
        {/* ── Hero ── */}
        <div className="ad-hero">
          <div className="ad-hero-inner">
            <div>
              <div className="ad-hero-greeting">Admin Portal</div>
              <h1 className="ad-hero-title">Welcome, {adminName}</h1>
              <p className="ad-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="ad-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">Admin Dashboard</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="ad-body">
          <div className="ad-inner">
            {/* ── Stats ── */}
            <div className="ad-stats">
              {statCards.map((s, i) => (
                <div key={i} className="ad-stat-card">
                  <div
                    className="ad-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="ad-stat-num">{s.value}</div>
                    <div className="ad-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Main grid ── */}
            <div className="ad-grid">
              {/* ── Appointments panel ── */}
              <div className="ad-panel">
                <div className="ad-panel-header">
                  <div>
                    <h3 className="ad-panel-title">Recent Appointments</h3>
                    <p className="ad-panel-count">
                      Showing <strong>{recentAppointments.length}</strong> of{" "}
                      {appointments.length} total
                    </p>
                  </div>
                  <span className="ad-count-pill">
                    {recentAppointments.length} shown
                  </span>
                </div>

                {recentAppointments.length === 0 ? (
                  <div className="ad-empty">
                    <i className="fas fa-calendar-times"></i>
                    <p>No appointments found.</p>
                  </div>
                ) : (
                  recentAppointments.map((apt, i) => {
                    const badge = getPaymentBadge(apt.paymentStatus);
                    const isExpanded = expandedRow === i;
                    return (
                      <div key={i} className="ad-appt-row">
                        <div
                          className="ad-appt-main"
                          onClick={() => setExpandedRow(isExpanded ? null : i)}
                        >
                          {/* Patient */}
                          <div>
                            <p className="ad-patient-name">{apt.name}</p>
                            <p className="ad-patient-email">{apt.email}</p>
                          </div>
                          {/* Doctor */}
                          <div>
                            <p className="ad-doctor-name">
                              {apt.doctorId?.fullName || "N/A"}
                            </p>
                            <p className="ad-doctor-spec">
                              {apt.doctorId?.specialist || ""}
                            </p>
                          </div>
                          {/* Time */}
                          <div>
                            <span className="ad-time-tag">
                              <i className={getTimeIcon(apt.time)}></i>{" "}
                              {apt.time}
                            </span>
                          </div>
                          {/* Date */}
                          <div className="ad-date-text">
                            {new Date(apt.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </div>
                          {/* Payment */}
                          <div>
                            <span
                              className="ad-pill"
                              style={{
                                background: badge.bg,
                                color: badge.color,
                              }}
                            >
                              <i className={badge.icon}></i> {apt.paymentStatus}
                            </span>
                          </div>
                          {/* Chevron */}
                          <button
                            className="ad-chevron-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedRow(isExpanded ? null : i);
                            }}
                          >
                            <i
                              className={`fas fa-chevron-${isExpanded ? "up" : "down"}`}
                            ></i>
                          </button>
                        </div>

                        {isExpanded && (
                          <div className="ad-appt-detail">
                            <div className="ad-detail-grid">
                              <div className="ad-detail-item">
                                <label>Phone</label>
                                <span>{apt.customerNumber || "N/A"}</span>
                              </div>
                              <div className="ad-detail-item">
                                <label>Full Date</label>
                                <span>
                                  {new Date(apt.date).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "numeric",
                                      month: "long",
                                      year: "numeric",
                                    },
                                  )}
                                </span>
                              </div>
                              <div className="ad-detail-item">
                                <label>Payment ID</label>
                                <span
                                  style={{
                                    fontFamily: "monospace",
                                    fontSize: "0.78rem",
                                  }}
                                >
                                  {apt.razorpayPaymentId || "N/A"}
                                </span>
                              </div>
                              <div
                                className="ad-detail-item"
                                style={{ gridColumn: "1 / -1" }}
                              >
                                <label>Description</label>
                                <span>
                                  {apt.description ||
                                    "No description provided."}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* ── Sidebar ── */}
              <div className="ad-sidebar">
                {/* Payment breakdown */}
                <div className="ad-sidebar-card">
                  <div className="ad-sidebar-header">
                    <i className="fas fa-chart-pie"></i>
                    <h4 className="ad-sidebar-title">Payment Overview</h4>
                  </div>
                  <div className="ad-breakdown">
                    {[
                      {
                        label: "Successful",
                        value: stats.successfulPayments,
                        color: "#4ade80",
                        dot: "#16a34a",
                      },
                      {
                        label: "Pending",
                        value: stats.pendingAppointments,
                        color: "#fbbf24",
                        dot: "#ca8a04",
                      },
                      {
                        label: "Failed",
                        value: appointments.filter(
                          (a) => a.paymentStatus === "Failed",
                        ).length,
                        color: "#f87171",
                        dot: "#dc2626",
                      },
                    ].map((item, i) => {
                      const pct =
                        stats.totalAppointments > 0
                          ? Math.round(
                              (item.value / stats.totalAppointments) * 100,
                            )
                          : 0;
                      return (
                        <div key={i}>
                          <div className="ad-breakdown-row">
                            <div className="ad-breakdown-label">
                              <div
                                className="ad-breakdown-dot"
                                style={{ background: item.dot }}
                              ></div>
                              {item.label}
                            </div>
                            <div className="ad-breakdown-val">
                              {item.value}{" "}
                              <span
                                style={{
                                  color: "var(--muted)",
                                  fontWeight: 400,
                                  fontSize: "0.72rem",
                                }}
                              >
                                ({pct}%)
                              </span>
                            </div>
                          </div>
                          <div className="ad-breakdown-bar-wrap">
                            <div
                              className="ad-breakdown-bar"
                              style={{
                                width: `${pct}%`,
                                background: item.color,
                              }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent contacts */}
                <div className="ad-sidebar-card">
                  <div className="ad-sidebar-header">
                    <i className="fas fa-envelope"></i>
                    <h4 className="ad-sidebar-title">Recent Messages</h4>
                  </div>
                  {contacts.length > 0 ? (
                    <div className="ad-msg-list">
                      {contacts.slice(0, 5).map((c, i) => (
                        <div key={i} className="ad-msg-item">
                          <p className="ad-msg-name">
                            {c.name || c.fullName || "Anonymous"}
                          </p>
                          <p className="ad-msg-email">{c.email}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="ad-msg-empty">No messages yet.</div>
                  )}
                </div>
              </div>
            </div>

            {/* ── Quick Actions ── */}
            <div className="ad-panel" style={{ overflow: "visible" }}>
              <div className="ad-panel-header">
                <div>
                  <h3 className="ad-panel-title">Quick Actions</h3>
                  <p className="ad-panel-count">Jump to any section</p>
                </div>
                <i
                  className="fas fa-bolt"
                  style={{ color: "var(--sky-dark)", fontSize: "0.9rem" }}
                ></i>
              </div>
              <div style={{ padding: "1.25rem 1.75rem" }}>
                <div className="ad-quick-grid">
                  {quickActions.map((a, i) => (
                    <Link key={i} to={a.to} className="ad-quick-card">
                      <div
                        className="ad-quick-icon"
                        style={{ background: a.color + "22", color: a.color }}
                      >
                        <i className={a.icon}></i>
                      </div>
                      <div>
                        <p className="ad-quick-label">{a.label}</p>
                        <p className="ad-quick-sub">{a.sub}</p>
                      </div>
                      <i className="fas fa-arrow-right ad-quick-arrow"></i>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
