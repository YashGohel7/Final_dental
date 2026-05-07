import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../services/appointmentService";
const Swal = require("sweetalert2");

const DoctorSchedule = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [filters, setFilters] = useState({
    date: "",
    status: "",
    paymentStatus: "",
  });

  useEffect(() => {
    loadDoctorSchedule();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [appointments, filters]);

  const loadDoctorSchedule = async () => {
    try {
      const data = await getDoctorAppointments();
      const sorted = data.sort(
        (a, b) =>
          new Date(`${a.date} ${a.time}`) - new Date(`${b.date} ${b.time}`),
      );
      setAppointments(sorted);
      setLoading(false);
    } catch (error) {
      console.error("Error loading doctor schedule:", error);
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error loading schedule",
        text: "Please try again later",
      });
    }
  };

  const applyFilters = () => {
    let filtered = [...appointments];
    if (filters.date)
      filtered = filtered.filter(
        (a) =>
          new Date(a.date).toDateString() ===
          new Date(filters.date).toDateString(),
      );
    if (filters.status)
      filtered = filtered.filter((a) => a.status === filters.status);
    if (filters.paymentStatus)
      filtered = filtered.filter(
        (a) => a.paymentStatus === filters.paymentStatus,
      );
    setFilteredAppointments(filtered);
  };

  const handleFilterChange = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));
  const clearFilters = () =>
    setFilters({ date: "", status: "", paymentStatus: "" });

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
      setAppointments((prev) =>
        prev.map((a) =>
          a._id === appointmentId ? { ...a, status: newStatus } : a,
        ),
      );
      Swal.fire({
        icon: "success",
        title: "Status Updated",
        text: `Updated to ${newStatus}`,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch {
      Swal.fire({ icon: "error", title: "Error updating status" });
    }
  };

  // ── FIX: new Date("2025-01-15") parses as UTC midnight, which in IST (UTC+5:30)
  // shifts to the previous day — causing today's appointments to appear as "past".
  // Solution: reconstruct dates using local year/month/day to stay in local timezone.
  const toLocalMidnight = (date) => {
    const d = new Date(date);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const getTodayMidnight = () => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const getTodaysAppointments = () => {
    const today = getTodayMidnight().getTime();
    return appointments.filter(
      (a) => toLocalMidnight(a.date).getTime() === today,
    );
  };

  const getUpcomingAppointments = () => {
    const today = getTodayMidnight();
    return appointments.filter((a) => toLocalMidnight(a.date) > today);
  };

  const getPastAppointments = () => {
    const today = getTodayMidnight();
    return appointments.filter((a) => toLocalMidnight(a.date) < today);
  };

  const getDateLabel = (date) => {
    const today = getTodayMidnight();
    const d = toLocalMidnight(date);
    if (d.getTime() === today.getTime())
      return { text: "Today", color: "#4fc3f7" };
    if (d > today) return { text: "Upcoming", color: "#4ade80" };
    return { text: "Past", color: "#9eb3c2" };
  };

  const getPaymentBadge = (status) => {
    if (status === "Success")
      return { bg: "#dcfce7", color: "#16a34a", icon: "fas fa-check-circle" };
    if (status === "Failed")
      return { bg: "#fee2e2", color: "#dc2626", icon: "fas fa-times-circle" };
    return { bg: "#fef9c3", color: "#ca8a04", icon: "fas fa-hourglass-half" };
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Confirmed":
        return { bg: "#dcfce7", color: "#16a34a", icon: "fas fa-check" };
      case "Completed":
        return { bg: "#e0f2fe", color: "#0a7bbf", icon: "fas fa-check-double" };
      case "Cancelled":
        return { bg: "#fee2e2", color: "#dc2626", icon: "fas fa-times" };
      case "No Show":
        return { bg: "#f3e8ff", color: "#7c3aed", icon: "fas fa-user-slash" };
      default:
        return { bg: "#fef9c3", color: "#ca8a04", icon: "fas fa-calendar" };
    }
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
          .ds-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .ds-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .ds-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="ds-loading">
          <div className="ds-spinner"></div>
          <p>Loading schedule…</p>
        </div>
      </>
    );
  }

  const statCards = [
    {
      icon: "fas fa-calendar-day",
      label: "Today's Appointments",
      value: getTodaysAppointments().length,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-clock",
      label: "Upcoming",
      value: getUpcomingAppointments().length,
      color: "#4ade80",
    },
    {
      icon: "fas fa-history",
      label: "Past Appointments",
      value: getPastAppointments().length,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-filter",
      label: "Filtered Results",
      value: filteredAppointments.length,
      color: "#c084fc",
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

        .ds { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ds-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .ds-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .ds-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .ds-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .ds-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .ds-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .ds-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .ds-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .ds-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ds-breadcrumb a:hover { color: #fff; }
        .ds-breadcrumb .active { color: var(--sky); }
        .ds-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .ds-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .ds-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .ds-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .ds-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ds-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .ds-stat-icon {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.05rem; flex-shrink: 0;
        }
        .ds-stat-num { font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .ds-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter panel ── */
        .ds-filter-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .ds-filter-header {
          padding: 1.1rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; gap: 0.6rem;
        }
        .ds-filter-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .ds-filter-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .ds-filter-body { padding: 1.25rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 1rem; align-items: end; }

        .ds-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.4rem; }
        .ds-input-wrap { position: relative; }
        .ds-input-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .ds-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box;
        }
        .ds-input:focus { border-color: var(--sky); }
        .ds-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; cursor: pointer;
        }
        .ds-select:focus { border-color: var(--sky); }
        .ds-clear-btn {
          height: 40px; padding: 0 1.1rem;
          background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem; white-space: nowrap;
          transition: all 0.2s;
        }
        .ds-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Main panel ── */
        .ds-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .ds-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .ds-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .ds-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .ds-panel-count strong { color: var(--navy); }
        .ds-count-pill {
          font-size: 0.72rem; font-weight: 700; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px;
        }

        /* Appointment rows */
        .ds-appt-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        .ds-appt-row:last-child { border-bottom: none; }
        .ds-appt-row:hover { background: #fafcff; }

        .ds-appt-main {
          padding: 1.1rem 1.75rem;
          display: grid; grid-template-columns: 1.4fr 1.8fr 1fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }

        .ds-date-block {}
        .ds-date-main { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.2rem; }
        .ds-time-tag {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.77rem; font-weight: 600; color: var(--text);
          background: #f0f7ff; padding: 0.25rem 0.6rem; border-radius: 7px; margin-bottom: 0.25rem;
        }
        .ds-time-tag i { color: var(--sky-dark); font-size: 0.68rem; }
        .ds-date-label {
          display: inline-block; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.05em;
          padding: 0.15rem 0.5rem; border-radius: 100px;
        }

        .ds-patient-name { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.1rem; }
        .ds-patient-email { font-size: 0.75rem; color: var(--muted); margin: 0; }

        .ds-desc { font-size: 0.8rem; color: var(--text); }

        .ds-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .ds-pill i { font-size: 0.62rem; }

        .ds-row-actions { display: flex; gap: 0.4rem; align-items: center; }
        .ds-action-btn {
          width: 34px; height: 34px; border-radius: 8px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.78rem; transition: all 0.2s;
        }
        .ds-action-btn.view { background: #e8f4fc; color: var(--sky-dark); }
        .ds-action-btn.view:hover { background: var(--sky-dark); color: #fff; }

        /* Status dropdown */
        .ds-status-wrap { position: relative; }
        .ds-status-btn {
          width: 34px; height: 34px; border-radius: 8px; border: none;
          background: #f0fdf4; color: #16a34a;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.78rem; transition: all 0.2s;
        }
        .ds-status-btn:hover { background: #16a34a; color: #fff; }
        .ds-dropdown {
          position: absolute; right: 0; top: calc(100% + 6px);
          background: #fff; border: 1px solid var(--border);
          border-radius: 10px; box-shadow: 0 8px 24px rgba(10,37,64,0.12);
          min-width: 160px; z-index: 100; overflow: hidden;
        }
        .ds-dropdown-item {
          padding: 0.6rem 1rem; font-size: 0.82rem; font-weight: 500;
          color: var(--text); cursor: pointer; display: flex; align-items: center;
          gap: 0.6rem; transition: background 0.15s; border: none; background: none; width: 100%; text-align: left;
        }
        .ds-dropdown-item:hover { background: #f8fafd; }
        .ds-dropdown-item i { width: 14px; font-size: 0.72rem; }

        /* Expanded detail */
        .ds-appt-detail {
          padding: 0 1.75rem 1.1rem;
          background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .ds-detail-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding-top: 1rem; }
        .ds-detail-item label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.2rem; }
        .ds-detail-item span { font-size: 0.855rem; color: var(--navy); font-weight: 500; }

        /* ── Today's quick cards ── */
        .ds-today-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.25rem; padding: 1.5rem 1.75rem; }
        .ds-today-card {
          border: 1px solid var(--border); border-radius: 12px; padding: 1.1rem 1.2rem;
          background: #fff; transition: transform 0.2s, box-shadow 0.2s;
        }
        .ds-today-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(10,37,64,0.07); }
        .ds-today-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
        .ds-today-time { font-size: 0.78rem; font-weight: 700; color: var(--sky-dark); display: flex; align-items: center; gap: 0.3rem; }
        .ds-today-name { font-size: 0.875rem; font-weight: 600; color: var(--navy); margin: 0 0 0.15rem; }
        .ds-today-phone { font-size: 0.75rem; color: var(--muted); margin: 0 0 0.4rem; }
        .ds-today-desc { font-size: 0.78rem; color: var(--text); margin: 0 0 0.85rem; }
        .ds-today-actions { display: flex; gap: 0.5rem; }
        .ds-today-btn {
          flex: 1; height: 32px; border-radius: 7px; border: 1.5px solid var(--border);
          font-size: 0.76rem; font-weight: 600; font-family: 'DM Sans', sans-serif;
          cursor: pointer; transition: all 0.2s; background: transparent;
        }
        .ds-today-btn.confirm { color: #16a34a; border-color: #bbf7d0; }
        .ds-today-btn.confirm:hover:not(:disabled) { background: #16a34a; color: #fff; border-color: #16a34a; }
        .ds-today-btn.complete { color: var(--sky-dark); border-color: #bae6fd; }
        .ds-today-btn.complete:hover:not(:disabled) { background: var(--sky-dark); color: #fff; border-color: var(--sky-dark); }
        .ds-today-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        /* Empty state */
        .ds-empty { text-align: center; padding: 4rem 1rem; }
        .ds-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .ds-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .ds-appt-main { grid-template-columns: 1.4fr 1.8fr 1fr 1fr auto; }
          .ds-appt-main > .ds-desc { display: none; }
          .ds-filter-body { grid-template-columns: 1fr 1fr auto; }
        }
        @media (max-width: 768px) {
          .ds-stats { grid-template-columns: repeat(2, 1fr); }
          .ds-filter-body { grid-template-columns: 1fr; }
          .ds-appt-main { grid-template-columns: 1.4fr 1.8fr 1fr auto; }
          .ds-appt-main > .ds-pill:first-of-type { display: none; }
        }
        @media (max-width: 480px) {
          .ds-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="ds">
        {/* ── Hero ── */}
        <div className="ds-hero">
          <div className="ds-hero-inner">
            <div>
              <div className="ds-hero-greeting">Doctor Portal</div>
              <h1 className="ds-hero-title">My Schedule</h1>
              <p className="ds-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="ds-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/doctor/dashboard">Doctor Dashboard</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">My Schedule</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="ds-body">
          <div className="ds-inner">
            {/* ── Stats ── */}
            <div className="ds-stats">
              {statCards.map((s, i) => (
                <div key={i} className="ds-stat-card">
                  <div
                    className="ds-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="ds-stat-num">{s.value}</div>
                    <div className="ds-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filters ── */}
            <div className="ds-filter-panel">
              <div className="ds-filter-header">
                <i className="fas fa-sliders-h"></i>
                <h4 className="ds-filter-title">Filters</h4>
              </div>
              <div className="ds-filter-body">
                <div className="ds-field">
                  <label>Date</label>
                  <div className="ds-input-wrap">
                    <i className="fas fa-calendar"></i>
                    <input
                      type="date"
                      className="ds-input"
                      value={filters.date}
                      onChange={(e) =>
                        handleFilterChange("date", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="ds-field">
                  <label>Appointment Status</label>
                  <select
                    className="ds-select"
                    value={filters.status}
                    onChange={(e) =>
                      handleFilterChange("status", e.target.value)
                    }
                  >
                    <option value="">All Statuses</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="ds-field">
                  <label>Payment Status</label>
                  <select
                    className="ds-select"
                    value={filters.paymentStatus}
                    onChange={(e) =>
                      handleFilterChange("paymentStatus", e.target.value)
                    }
                  >
                    <option value="">All Payments</option>
                    <option value="Pending">Pending</option>
                    <option value="Success">Success</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
                <div>
                  <button className="ds-clear-btn" onClick={clearFilters}>
                    <i className="fas fa-times"></i> Clear
                  </button>
                </div>
              </div>
            </div>

            {/* ── Schedule Table ── */}
            <div className="ds-panel">
              <div className="ds-panel-header">
                <div>
                  <h3 className="ds-panel-title">Appointment Schedule</h3>
                  <p className="ds-panel-count">
                    Showing <strong>{filteredAppointments.length}</strong> of{" "}
                    {appointments.length} total
                  </p>
                </div>
                <span className="ds-count-pill">
                  {filteredAppointments.length} appointments
                </span>
              </div>

              {filteredAppointments.length === 0 ? (
                <div className="ds-empty">
                  <i className="fas fa-calendar-times"></i>
                  <p>No appointments found matching your criteria.</p>
                </div>
              ) : (
                filteredAppointments.map((apt, i) => {
                  const payBadge = getPaymentBadge(apt.paymentStatus);
                  const statusBadge = getStatusBadge(apt.status);
                  const dateLabel = getDateLabel(apt.date);
                  const isExpanded = expandedRow === i;

                  return (
                    <div key={apt._id || i} className="ds-appt-row">
                      <div
                        className="ds-appt-main"
                        onClick={() => setExpandedRow(isExpanded ? null : i)}
                      >
                        {/* Date & Time */}
                        <div className="ds-date-block">
                          <p className="ds-date-main">
                            {new Date(apt.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                          <span className="ds-time-tag">
                            <i className={getTimeIcon(apt.time)}></i> {apt.time}
                          </span>
                          <br />
                          <span
                            className="ds-date-label"
                            style={{
                              background: dateLabel.color + "22",
                              color: dateLabel.color,
                            }}
                          >
                            {dateLabel.text}
                          </span>
                        </div>

                        {/* Patient */}
                        <div>
                          <p className="ds-patient-name">{apt.name}</p>
                          <p className="ds-patient-email">{apt.email}</p>
                        </div>

                        {/* Description */}
                        <div className="ds-desc">
                          {apt.description?.length > 45
                            ? apt.description.substring(0, 45) + "…"
                            : apt.description}
                        </div>

                        {/* Payment */}
                        <div>
                          <span
                            className="ds-pill"
                            style={{
                              background: payBadge.bg,
                              color: payBadge.color,
                            }}
                          >
                            <i className={payBadge.icon}></i>{" "}
                            {apt.paymentStatus || "Pending"}
                          </span>
                        </div>

                        {/* Appt Status */}
                        <div>
                          <span
                            className="ds-pill"
                            style={{
                              background: statusBadge.bg,
                              color: statusBadge.color,
                            }}
                          >
                            <i className={statusBadge.icon}></i>{" "}
                            {apt.status || "pending"}
                          </span>
                        </div>

                        {/* Actions */}
                        <div
                          className="ds-row-actions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            className="ds-action-btn view"
                            title="Toggle Details"
                            onClick={() =>
                              setExpandedRow(isExpanded ? null : i)
                            }
                          >
                            <i
                              className={`fas fa-chevron-${isExpanded ? "up" : "down"}`}
                            ></i>
                          </button>
                          <div className="ds-status-wrap">
                            <button
                              className="ds-status-btn"
                              title="Update Status"
                              onClick={(e) => {
                                const menu = e.currentTarget.nextSibling;
                                menu.style.display =
                                  menu.style.display === "block"
                                    ? "none"
                                    : "block";
                                const close = () => {
                                  menu.style.display = "none";
                                  document.removeEventListener("click", close);
                                };
                                setTimeout(
                                  () =>
                                    document.addEventListener("click", close),
                                  0,
                                );
                              }}
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <div
                              className="ds-dropdown"
                              style={{ display: "none" }}
                            >
                              {[
                                {
                                  status: "Confirmed",
                                  icon: "fas fa-check",
                                  color: "#16a34a",
                                  label: "Confirm",
                                },
                                {
                                  status: "Completed",
                                  icon: "fas fa-check-double",
                                  color: "#0a7bbf",
                                  label: "Mark Complete",
                                },
                                {
                                  status: "Cancelled",
                                  icon: "fas fa-times",
                                  color: "#dc2626",
                                  label: "Cancel",
                                },
                                {
                                  status: "Scheduled",
                                  icon: "fas fa-clock",
                                  color: "#ca8a04",
                                  label: "Set Scheduled",
                                },
                              ].map((opt) => (
                                <button
                                  key={opt.status}
                                  className="ds-dropdown-item"
                                  onClick={() =>
                                    handleStatusUpdate(apt._id, opt.status)
                                  }
                                >
                                  <i
                                    className={opt.icon}
                                    style={{ color: opt.color }}
                                  ></i>{" "}
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="ds-appt-detail">
                          <div className="ds-detail-grid">
                            <div className="ds-detail-item">
                              <label>Phone</label>
                              <span>{apt.customerNumber || "N/A"}</span>
                            </div>
                            <div className="ds-detail-item">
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
                            <div className="ds-detail-item">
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
                              className="ds-detail-item"
                              style={{ gridColumn: "1 / -1" }}
                            >
                              <label>Description / Concern</label>
                              <span>
                                {apt.description || "No description provided."}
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

            {/* ── Today's Schedule Quick Cards ── */}
            {getTodaysAppointments().length > 0 && (
              <div className="ds-panel">
                <div className="ds-panel-header">
                  <div>
                    <h3 className="ds-panel-title">Today's Schedule</h3>
                    <p className="ds-panel-count">
                      <strong>{getTodaysAppointments().length}</strong>{" "}
                      appointments today
                    </p>
                  </div>
                  <span
                    className="ds-count-pill"
                    style={{ background: "#dcfce7", color: "#16a34a" }}
                  >
                    <i
                      className="fas fa-calendar-day"
                      style={{ marginRight: "0.35rem" }}
                    ></i>
                    Today
                  </span>
                </div>
                <div className="ds-today-grid">
                  {getTodaysAppointments().map((apt, i) => {
                    const sb = getStatusBadge(apt.status);
                    return (
                      <div key={i} className="ds-today-card">
                        <div className="ds-today-card-header">
                          <span className="ds-today-time">
                            <i className={getTimeIcon(apt.time)}></i> {apt.time}
                          </span>
                          <span
                            className="ds-pill"
                            style={{
                              background: sb.bg,
                              color: sb.color,
                              fontSize: "0.68rem",
                            }}
                          >
                            <i className={sb.icon}></i>{" "}
                            {apt.status || "pending"}
                          </span>
                        </div>
                        <p className="ds-today-name">{apt.name}</p>
                        <p className="ds-today-phone">
                          <i
                            className="fas fa-phone"
                            style={{
                              color: "var(--sky-dark)",
                              marginRight: "0.35rem",
                              fontSize: "0.7rem",
                            }}
                          ></i>
                          {apt.customerNumber}
                        </p>
                        <p className="ds-today-desc">
                          {apt.description?.substring(0, 60)}
                          {apt.description?.length > 60 ? "…" : ""}
                        </p>
                        <div className="ds-today-actions">
                          <button
                            className="ds-today-btn confirm"
                            onClick={() =>
                              handleStatusUpdate(apt._id, "Confirmed")
                            }
                            disabled={apt.status === "Confirmed"}
                          >
                            <i
                              className="fas fa-check"
                              style={{ marginRight: "0.3rem" }}
                            ></i>
                            Confirm
                          </button>
                          <button
                            className="ds-today-btn complete"
                            onClick={() =>
                              handleStatusUpdate(apt._id, "Completed")
                            }
                            disabled={apt.status === "Completed"}
                          >
                            <i
                              className="fas fa-check-double"
                              style={{ marginRight: "0.3rem" }}
                            ></i>
                            Complete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorSchedule;
