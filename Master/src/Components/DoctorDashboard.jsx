import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../services/appointmentService";
const Swal = require("sweetalert2");

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    todayAppointments: 0,
    upcomingAppointments: 0,
    completedAppointments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [expandedRow, setExpandedRow] = useState(null);

  // Get doctor name from localStorage
  const doctorName = (() => {
    try {
      const u = JSON.parse(localStorage.getItem("userdetails"));
      return u?.firstName || "Doctor";
    } catch {
      return "Doctor";
    }
  })();

  useEffect(() => {
    loadDoctorData();
  }, []);

  const loadDoctorData = async () => {
    try {
      const data = await getDoctorAppointments();
      setAppointments(data);

      const todayStr = new Date();
      todayStr.setHours(0, 0, 0, 0);

      setStats({
        totalAppointments: data.length,
        todayAppointments: data.filter((a) => {
          const d = new Date(a.date);
          d.setHours(0, 0, 0, 0);
          return d.getTime() === todayStr.getTime();
        }).length,
        upcomingAppointments: data.filter((a) => {
          const d = new Date(a.date);
          d.setHours(0, 0, 0, 0);
          return d >= todayStr;
        }).length,
        completedAppointments: data.filter((a) => a.paymentStatus === "Success")
          .length,
      });
    } catch (error) {
      console.error("Error loading doctor data:", error);
      Swal.fire({
        icon: "error",
        title: "Error loading dashboard",
        text: "Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async (appointmentId) => {
    try {
      await updateAppointmentStatus(appointmentId, "Completed");
      Swal.fire({
        icon: "success",
        title: "Marked as Complete",
        showConfirmButton: false,
        timer: 1500,
      });
      loadDoctorData();
    } catch {
      Swal.fire({ icon: "error", title: "Failed to update status" });
    }
  };

  const filteredAppointments = selectedDate
    ? appointments.filter(
        (a) =>
          new Date(a.date).toDateString() ===
          new Date(selectedDate).toDateString(),
      )
    : appointments;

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

  const statCards = [
    {
      icon: "fas fa-calendar-check",
      label: "Total Appointments",
      value: stats.totalAppointments,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-calendar-day",
      label: "Today's Schedule",
      value: stats.todayAppointments,
      color: "#4ade80",
    },
    {
      icon: "fas fa-clock",
      label: "Upcoming",
      value: stats.upcomingAppointments,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-check-double",
      label: "Payment Successful",
      value: stats.completedAppointments,
      color: "#c084fc",
    },
  ];

  if (loading) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
          .dd-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .dd-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .dd-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="dd-loading">
          <div className="dd-spinner"></div>
          <p>Loading your dashboard…</p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .dd { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .dd-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .dd-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .dd-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .dd-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .dd-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .dd-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .dd-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .dd-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .dd-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .dd-breadcrumb a:hover { color: #fff; }
        .dd-breadcrumb .active { color: var(--sky); }
        .dd-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .dd-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .dd-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .dd-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .dd-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .dd-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .dd-stat-icon {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.05rem; flex-shrink: 0;
        }
        .dd-stat-num { font-family: 'DM Sans', sans-serif; font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .dd-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Grid layout ── */
        .dd-grid { display: grid; grid-template-columns: 1fr 320px; gap: 2rem; align-items: start; }

        /* ── Appointments panel ── */
        .dd-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .dd-panel-header {
          padding: 1.4rem 1.75rem;
          display: flex; align-items: center; justify-content: space-between;
          border-bottom: 1px solid var(--border); gap: 1rem; flex-wrap: wrap;
        }
        .dd-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .dd-panel-count {
          font-size: 0.78rem; color: var(--muted); margin: 0;
        }
        .dd-panel-count strong { color: var(--navy); }

        /* Date filter */
        .dd-date-filter { display: flex; align-items: center; gap: 0.6rem; }
        .dd-date-wrap { position: relative; }
        .dd-date-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .dd-date-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; box-sizing: border-box;
        }
        .dd-date-input:focus { border-color: var(--sky); }
        .dd-clear-btn {
          height: 40px; padding: 0 0.9rem;
          background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem;
          transition: all 0.2s;
        }
        .dd-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* Appointment rows */
        .dd-appt-row {
          border-bottom: 1px solid var(--border);
          transition: background 0.15s;
        }
        .dd-appt-row:last-child { border-bottom: none; }
        .dd-appt-row:hover { background: #fafcff; }

        .dd-appt-main {
          padding: 1.1rem 1.75rem;
          display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }

        .dd-patient-name { font-weight: 600; color: var(--navy); font-size: 0.9rem; margin: 0 0 0.1rem; }
        .dd-patient-email { font-size: 0.75rem; color: var(--muted); margin: 0; }

        .dd-time-tag {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.77rem; font-weight: 600; color: var(--text);
          background: #f0f7ff; padding: 0.3rem 0.65rem; border-radius: 7px;
        }
        .dd-time-tag i { color: var(--sky-dark); font-size: 0.68rem; }

        .dd-date-badge { font-size: 0.8rem; color: var(--text); font-weight: 500; }

        .dd-pay-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .dd-pay-pill i { font-size: 0.62rem; }

        .dd-row-actions { display: flex; gap: 0.5rem; }
        .dd-action-btn {
          width: 34px; height: 34px; border-radius: 8px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.78rem; transition: all 0.2s;
        }
        .dd-action-btn.view { background: #e8f4fc; color: var(--sky-dark); }
        .dd-action-btn.view:hover { background: var(--sky-dark); color: #fff; }
        .dd-action-btn.complete { background: #dcfce7; color: #16a34a; }
        .dd-action-btn.complete:hover { background: #16a34a; color: #fff; }

        /* Expanded detail */
        .dd-appt-detail {
          padding: 0 1.75rem 1.1rem;
          background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .dd-detail-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding-top: 1rem; }
        .dd-detail-item label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.2rem; }
        .dd-detail-item span { font-size: 0.855rem; color: var(--navy); font-weight: 500; }

        /* Empty state */
        .dd-empty { text-align: center; padding: 3rem 1rem; }
        .dd-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .dd-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Right sidebar ── */
        .dd-sidebar { display: flex; flex-direction: column; gap: 1.5rem; }

        .dd-sidebar-card {
          background: #fff; border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
          box-shadow: 0 4px 24px rgba(10,37,64,0.05);
        }
        .dd-sidebar-header {
          padding: 1.1rem 1.4rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; gap: 0.6rem;
        }
        .dd-sidebar-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .dd-sidebar-title { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; font-weight: 700; color: var(--navy); margin: 0; }

        /* Today's overview */
        .dd-today-list { padding: 0.75rem 0; }
        .dd-today-item {
          padding: 0.7rem 1.4rem;
          display: flex; align-items: center; gap: 0.85rem;
          border-bottom: 1px solid var(--border); transition: background 0.15s;
        }
        .dd-today-item:last-child { border-bottom: none; }
        .dd-today-item:hover { background: #f8fafd; }
        .dd-today-dot {
          width: 8px; height: 8px; border-radius: 50%;
          flex-shrink: 0; background: var(--sky);
        }
        .dd-today-name { font-size: 0.835rem; font-weight: 600; color: var(--navy); margin: 0 0 0.1rem; }
        .dd-today-time { font-size: 0.72rem; color: var(--muted); margin: 0; }
        .dd-today-empty { padding: 1.5rem 1.4rem; text-align: center; font-size: 0.84rem; color: var(--muted); }

        /* Quick actions */
        .dd-quick-actions { padding: 1.1rem; display: flex; flex-direction: column; gap: 0.6rem; }
        .dd-quick-link {
          display: flex; align-items: center; gap: 0.75rem;
          padding: 0.75rem 1rem; border-radius: 10px;
          text-decoration: none; transition: background 0.2s, transform 0.15s;
          border: 1px solid var(--border); background: #f8fafd;
        }
        .dd-quick-link:hover { background: #edf6fc; border-color: var(--sky); transform: translateX(2px); }
        .dd-quick-link-icon {
          width: 34px; height: 34px; border-radius: 9px;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 0.8rem; flex-shrink: 0;
        }
        .dd-quick-link-label { font-size: 0.845rem; font-weight: 600; color: var(--navy); margin: 0; }
        .dd-quick-link-sub { font-size: 0.72rem; color: var(--muted); margin: 0; }
        .dd-quick-link-arrow { margin-left: auto; color: var(--muted); font-size: 0.7rem; }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .dd-grid { grid-template-columns: 1fr; }
          .dd-appt-main { grid-template-columns: 2fr 1fr 1fr auto; }
          .dd-appt-main > .dd-date-badge { display: none; }
        }
        @media (max-width: 768px) {
          .dd-stats { grid-template-columns: repeat(2, 1fr); }
          .dd-appt-main { grid-template-columns: 1fr 1fr auto; }
          .dd-appt-main > .dd-pay-pill { display: none; }
          .dd-detail-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .dd-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="dd">
        {/* ── Hero ── */}
        <div className="dd-hero">
          <div className="dd-hero-inner">
            <div>
              <div className="dd-hero-greeting">Doctor Portal</div>
              <h1 className="dd-hero-title">Welcome, Dr. {doctorName}</h1>
              <p className="dd-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="dd-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">Doctor Dashboard</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="dd-body">
          <div className="dd-inner">
            {/* ── Stats ── */}
            <div className="dd-stats">
              {statCards.map((s, i) => (
                <div key={i} className="dd-stat-card">
                  <div
                    className="dd-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="dd-stat-num">{s.value}</div>
                    <div className="dd-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Main grid ── */}
            <div className="dd-grid">
              {/* ── Appointments panel ── */}
              <div className="dd-panel">
                <div className="dd-panel-header">
                  <div>
                    <h3 className="dd-panel-title">Appointments</h3>
                    <p className="dd-panel-count">
                      Showing <strong>{filteredAppointments.length}</strong> of{" "}
                      {appointments.length} total
                    </p>
                  </div>
                  <div className="dd-date-filter">
                    <div className="dd-date-wrap">
                      <i className="fas fa-calendar"></i>
                      <input
                        type="date"
                        className="dd-date-input"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>
                    <button
                      className="dd-clear-btn"
                      onClick={() => setSelectedDate("")}
                    >
                      <i className="fas fa-times"></i> All
                    </button>
                  </div>
                </div>

                {filteredAppointments.length === 0 ? (
                  <div className="dd-empty">
                    <i className="fas fa-calendar-times"></i>
                    <p>
                      {selectedDate
                        ? "No appointments for this date."
                        : "No appointments found."}
                    </p>
                  </div>
                ) : (
                  filteredAppointments.map((apt, i) => {
                    const badge = getPaymentBadge(apt.paymentStatus);
                    const isExpanded = expandedRow === i;
                    return (
                      <div key={i} className="dd-appt-row">
                        <div
                          className="dd-appt-main"
                          onClick={() => setExpandedRow(isExpanded ? null : i)}
                        >
                          {/* Patient */}
                          <div>
                            <p className="dd-patient-name">{apt.name}</p>
                            <p className="dd-patient-email">{apt.email}</p>
                          </div>

                          {/* Time */}
                          <div>
                            <span className="dd-time-tag">
                              <i className={getTimeIcon(apt.time)}></i>
                              {apt.time}
                            </span>
                          </div>

                          {/* Date */}
                          <div className="dd-date-badge">
                            {new Date(apt.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            })}
                          </div>

                          {/* Payment status */}
                          <div>
                            <span
                              className="dd-pay-pill"
                              style={{
                                background: badge.bg,
                                color: badge.color,
                              }}
                            >
                              <i className={badge.icon}></i>{" "}
                              {apt.paymentStatus || "Pending"}
                            </span>
                          </div>

                          {/* Actions */}
                          <div
                            className="dd-row-actions"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              className="dd-action-btn view"
                              title="View Details"
                              onClick={() =>
                                setExpandedRow(isExpanded ? null : i)
                              }
                            >
                              <i
                                className={`fas fa-chevron-${isExpanded ? "up" : "down"}`}
                              ></i>
                            </button>
                            <button
                              className="dd-action-btn complete"
                              title="Mark Complete"
                              onClick={() => handleMarkComplete(apt._id)}
                            >
                              <i className="fas fa-check"></i>
                            </button>
                          </div>
                        </div>

                        {/* Expanded detail */}
                        {isExpanded && (
                          <div className="dd-appt-detail">
                            <div className="dd-detail-grid">
                              <div className="dd-detail-item">
                                <label>Phone</label>
                                <span>{apt.customerNumber || "N/A"}</span>
                              </div>
                              <div className="dd-detail-item">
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
                              <div className="dd-detail-item">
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
                                className="dd-detail-item"
                                style={{ gridColumn: "1 / -1" }}
                              >
                                <label>Description / Concern</label>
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
              <div className="dd-sidebar">
                {/* Today's patients */}
                <div className="dd-sidebar-card">
                  <div className="dd-sidebar-header">
                    <i className="fas fa-calendar-day"></i>
                    <h4 className="dd-sidebar-title">Today's Patients</h4>
                  </div>
                  {(() => {
                    const todayApts = appointments.filter((a) => {
                      const d = new Date(a.date);
                      d.setHours(0, 0, 0, 0);
                      const t = new Date();
                      t.setHours(0, 0, 0, 0);
                      return d.getTime() === t.getTime();
                    });
                    return todayApts.length > 0 ? (
                      <div className="dd-today-list">
                        {todayApts.map((a, i) => (
                          <div key={i} className="dd-today-item">
                            <div className="dd-today-dot"></div>
                            <div>
                              <p className="dd-today-name">{a.name}</p>
                              <p className="dd-today-time">{a.time} slot</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="dd-today-empty">
                        No patients scheduled today.
                      </div>
                    );
                  })()}
                </div>

                {/* Quick actions */}
                <div className="dd-sidebar-card">
                  <div className="dd-sidebar-header">
                    <i className="fas fa-bolt"></i>
                    <h4 className="dd-sidebar-title">Quick Actions</h4>
                  </div>
                  <div className="dd-quick-actions">
                    {[
                      {
                        to: "/profile",
                        icon: "fas fa-user",
                        label: "My Profile",
                        sub: "View and update your info",
                      },
                      {
                        to: "/contact",
                        icon: "fas fa-headset",
                        label: "Support",
                        sub: "Get help from admin",
                      },
                    ].map((l, i) => (
                      <Link key={i} to={l.to} className="dd-quick-link">
                        <div className="dd-quick-link-icon">
                          <i className={l.icon}></i>
                        </div>
                        <div>
                          <p className="dd-quick-link-label">{l.label}</p>
                          <p className="dd-quick-link-sub">{l.sub}</p>
                        </div>
                        <i className="fas fa-chevron-right dd-quick-link-arrow"></i>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorDashboard;
