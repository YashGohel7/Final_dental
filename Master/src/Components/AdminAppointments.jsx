import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getAllAppointments,
  deleteAppointment,
} from "../services/appointmentService";
const Swal = require("sweetalert2");

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [filters, setFilters] = useState({
    paymentStatus: "",
    date: "",
    doctor: "",
  });

  useEffect(() => {
    loadAppointments();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [appointments, filters]);

  const loadAppointments = async () => {
    try {
      const data = await getAllAppointments();
      setAppointments(data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading appointments:", error);
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error loading appointments",
        text: "Please try again later",
      });
    }
  };

  const applyFilters = () => {
    let filtered = [...appointments];
    if (filters.paymentStatus)
      filtered = filtered.filter(
        (a) => a.paymentStatus === filters.paymentStatus,
      );
    if (filters.date)
      filtered = filtered.filter(
        (a) =>
          new Date(a.date).toDateString() ===
          new Date(filters.date).toDateString(),
      );
    if (filters.doctor)
      filtered = filtered.filter((a) =>
        a.doctorId?.fullName
          ?.toLowerCase()
          .includes(filters.doctor.toLowerCase()),
      );
    setFilteredAppointments(filtered);
  };

  const handleFilterChange = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));
  const clearFilters = () =>
    setFilters({ paymentStatus: "", date: "", doctor: "" });

  const handleDeleteAppointment = async (appointmentId) => {
    try {
      await deleteAppointment(appointmentId);
      setAppointments((prev) => prev.filter((a) => a._id !== appointmentId));
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Appointment deleted successfully.",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error deleting appointment:", error);
      Swal.fire({
        icon: "error",
        title: "Error deleting appointment",
        text: "Please try again later",
      });
    }
  };

  const confirmDelete = (id) => {
    Swal.fire({
      title: "Delete this appointment?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#7a94aa",
      confirmButtonText: "Yes, delete it",
    }).then((result) => {
      if (result.isConfirmed) handleDeleteAppointment(id);
    });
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
          .aa-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .aa-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .aa-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="aa-loading">
          <div className="aa-spinner"></div>
          <p>Loading appointments…</p>
        </div>
      </>
    );
  }

  const statCards = [
    {
      icon: "fas fa-calendar-check",
      label: "Total Appointments",
      value: appointments.length,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-hourglass-half",
      label: "Pending Payments",
      value: appointments.filter((a) => a.paymentStatus === "Pending").length,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-check-circle",
      label: "Successful Payments",
      value: appointments.filter((a) => a.paymentStatus === "Success").length,
      color: "#4ade80",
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

        .aa { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .aa-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .aa-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .aa-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .aa-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .aa-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .aa-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .aa-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .aa-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .aa-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .aa-breadcrumb a:hover { color: #fff; }
        .aa-breadcrumb .active { color: var(--sky); }
        .aa-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .aa-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .aa-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .aa-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .aa-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .aa-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .aa-stat-icon {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.05rem; flex-shrink: 0;
        }
        .aa-stat-num { font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .aa-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter panel ── */
        .aa-filter-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .aa-filter-header {
          padding: 1.1rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; gap: 0.6rem;
        }
        .aa-filter-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .aa-filter-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .aa-filter-body {
          padding: 1.25rem 1.75rem;
          display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 1rem; align-items: end;
        }
        .aa-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.4rem; }
        .aa-input-wrap { position: relative; }
        .aa-input-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .aa-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box;
        }
        .aa-input:focus { border-color: var(--sky); }
        .aa-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; cursor: pointer;
        }
        .aa-select:focus { border-color: var(--sky); }
        .aa-clear-btn {
          height: 40px; padding: 0 1.1rem;
          background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem; white-space: nowrap;
          transition: all 0.2s;
        }
        .aa-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Table panel ── */
        .aa-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .aa-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .aa-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .aa-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .aa-panel-count strong { color: var(--navy); }
        .aa-count-pill {
          font-size: 0.72rem; font-weight: 700; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px;
        }

        /* Rows */
        .aa-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        .aa-row:last-child { border-bottom: none; }
        .aa-row:hover { background: #fafcff; }

        .aa-row-main {
          padding: 1rem 1.75rem;
          display: grid; grid-template-columns: 2fr 1.5fr 1.2fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }

        .aa-patient-name { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.1rem; }
        .aa-patient-email { font-size: 0.73rem; color: var(--muted); margin: 0; }
        .aa-doctor-name { font-weight: 600; color: var(--navy); font-size: 0.85rem; margin: 0 0 0.1rem; }
        .aa-doctor-spec { font-size: 0.72rem; color: var(--muted); margin: 0; }

        .aa-date-main { font-weight: 600; color: var(--navy); font-size: 0.82rem; margin: 0 0 0.2rem; }
        .aa-time-tag {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.75rem; font-weight: 600; color: var(--text);
          background: #f0f7ff; padding: 0.2rem 0.55rem; border-radius: 6px;
        }
        .aa-time-tag i { color: var(--sky-dark); font-size: 0.65rem; }

        .aa-desc { font-size: 0.79rem; color: var(--text); }

        .aa-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .aa-pill i { font-size: 0.62rem; }

        /* Row actions */
        .aa-row-actions { display: flex; gap: 0.4rem; align-items: center; }
        .aa-action-btn {
          width: 32px; height: 32px; border-radius: 8px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.75rem; transition: all 0.2s; flex-shrink: 0;
        }
        .aa-action-btn.expand { background: #e8f4fc; color: var(--sky-dark); }
        .aa-action-btn.expand:hover { background: var(--sky-dark); color: #fff; }
        .aa-action-btn.view { background: #f0f7ff; color: var(--sky-dark); }
        .aa-action-btn.view:hover { background: var(--sky-dark); color: #fff; }
        .aa-action-btn.delete { background: #fee2e2; color: #dc2626; }
        .aa-action-btn.delete:hover { background: #dc2626; color: #fff; }

        /* Expanded detail */
        .aa-row-detail {
          padding: 0 1.75rem 1rem;
          background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .aa-detail-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; padding-top: 0.85rem; }
        .aa-detail-item label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.2rem; }
        .aa-detail-item span { font-size: 0.845rem; color: var(--navy); font-weight: 500; }

        /* Empty state */
        .aa-empty { text-align: center; padding: 4rem 1rem; }
        .aa-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .aa-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .aa-row-main { grid-template-columns: 2fr 1.5fr 1fr 1fr auto; }
          .aa-row-main > .aa-desc { display: none; }
          .aa-filter-body { grid-template-columns: 1fr 1fr auto; }
          .aa-detail-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .aa-stats { grid-template-columns: repeat(2, 1fr); }
          .aa-filter-body { grid-template-columns: 1fr; }
          .aa-row-main { grid-template-columns: 2fr 1fr 1fr auto; }
          .aa-row-main > .aa-doctor-name { display: none; }
          .aa-detail-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .aa-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="aa">
        {/* ── Hero ── */}
        <div className="aa-hero">
          <div className="aa-hero-inner">
            <div>
              <div className="aa-hero-greeting">Admin Portal</div>
              <h1 className="aa-hero-title">Manage Appointments</h1>
              <p className="aa-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="aa-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/admin/dashboard">Admin Dashboard</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">Appointments</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="aa-body">
          <div className="aa-inner">
            {/* ── Stats ── */}
            <div className="aa-stats">
              {statCards.map((s, i) => (
                <div key={i} className="aa-stat-card">
                  <div
                    className="aa-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="aa-stat-num">{s.value}</div>
                    <div className="aa-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filters ── */}
            <div className="aa-filter-panel">
              <div className="aa-filter-header">
                <i className="fas fa-sliders-h"></i>
                <h4 className="aa-filter-title">Filters</h4>
              </div>
              <div className="aa-filter-body">
                <div className="aa-field">
                  <label>Payment Status</label>
                  <select
                    className="aa-select"
                    value={filters.paymentStatus}
                    onChange={(e) =>
                      handleFilterChange("paymentStatus", e.target.value)
                    }
                  >
                    <option value="">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Success">Success</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
                <div className="aa-field">
                  <label>Date</label>
                  <div className="aa-input-wrap">
                    <i className="fas fa-calendar"></i>
                    <input
                      type="date"
                      className="aa-input"
                      value={filters.date}
                      onChange={(e) =>
                        handleFilterChange("date", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="aa-field">
                  <label>Doctor</label>
                  <div className="aa-input-wrap">
                    <i className="fas fa-user-md"></i>
                    <input
                      type="text"
                      className="aa-input"
                      placeholder="Search doctor name…"
                      value={filters.doctor}
                      onChange={(e) =>
                        handleFilterChange("doctor", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <button className="aa-clear-btn" onClick={clearFilters}>
                    <i className="fas fa-times"></i> Clear
                  </button>
                </div>
              </div>
            </div>

            {/* ── Appointments panel ── */}
            <div className="aa-panel">
              <div className="aa-panel-header">
                <div>
                  <h3 className="aa-panel-title">All Appointments</h3>
                  <p className="aa-panel-count">
                    Showing <strong>{filteredAppointments.length}</strong> of{" "}
                    {appointments.length} total
                  </p>
                </div>
                <span className="aa-count-pill">
                  {filteredAppointments.length} results
                </span>
              </div>

              {filteredAppointments.length === 0 ? (
                <div className="aa-empty">
                  <i className="fas fa-calendar-times"></i>
                  <p>No appointments found matching your criteria.</p>
                </div>
              ) : (
                filteredAppointments.map((apt, i) => {
                  const badge = getPaymentBadge(apt.paymentStatus);
                  const isExpanded = expandedRow === i;
                  return (
                    <div key={apt._id || i} className="aa-row">
                      <div
                        className="aa-row-main"
                        onClick={() => setExpandedRow(isExpanded ? null : i)}
                      >
                        {/* Patient */}
                        <div>
                          <p className="aa-patient-name">{apt.name}</p>
                          <p className="aa-patient-email">{apt.email}</p>
                        </div>

                        {/* Doctor */}
                        <div>
                          <p className="aa-doctor-name">
                            {apt.doctorId?.fullName || "N/A"}
                          </p>
                          <p className="aa-doctor-spec">
                            {apt.doctorId?.specialist || ""}
                          </p>
                        </div>

                        {/* Date & Time */}
                        <div>
                          <p className="aa-date-main">
                            {new Date(apt.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                          <span className="aa-time-tag">
                            <i className={getTimeIcon(apt.time)}></i> {apt.time}
                          </span>
                        </div>

                        {/* Description */}
                        <div className="aa-desc">
                          {apt.description?.length > 35
                            ? apt.description.substring(0, 35) + "…"
                            : apt.description}
                        </div>

                        {/* Payment */}
                        <div>
                          <span
                            className="aa-pill"
                            style={{ background: badge.bg, color: badge.color }}
                          >
                            <i className={badge.icon}></i> {apt.paymentStatus}
                          </span>
                        </div>

                        {/* Actions */}
                        <div
                          className="aa-row-actions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            className="aa-action-btn expand"
                            title="Toggle Details"
                            onClick={() =>
                              setExpandedRow(isExpanded ? null : i)
                            }
                          >
                            <i
                              className={`fas fa-chevron-${isExpanded ? "up" : "down"}`}
                            ></i>
                          </button>
                          <button
                            className="aa-action-btn view"
                            title="View Details"
                            onClick={() => {
                              const b = getPaymentBadge(apt.paymentStatus);
                              Swal.fire({
                                title: "Appointment Details",
                                html: `
                                  <div class="text-start" style="font-family:'DM Sans',sans-serif">
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Patient:</strong> ${apt.name}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Email:</strong> ${apt.email}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Phone:</strong> ${apt.customerNumber}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Doctor:</strong> ${apt.doctorId?.fullName || "N/A"} ${apt.doctorId?.specialist ? "· " + apt.doctorId.specialist : ""}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Date:</strong> ${new Date(apt.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Time:</strong> ${apt.time}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Description:</strong> ${apt.description || "N/A"}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Payment:</strong> <span style="background:${b.bg};color:${b.color};padding:2px 10px;border-radius:100px;font-size:0.78rem;font-weight:700">${apt.paymentStatus}</span></p>
                                    <p style="margin:0"><strong style="color:#0a2540">Payment ID:</strong> <span style="font-family:monospace;font-size:0.82rem">${apt.razorpayPaymentId || "N/A"}</span></p>
                                  </div>
                                `,
                                width: "560px",
                                showCloseButton: true,
                                showConfirmButton: false,
                              });
                            }}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button
                            className="aa-action-btn delete"
                            title="Delete Appointment"
                            onClick={() => confirmDelete(apt._id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="aa-row-detail">
                          <div className="aa-detail-grid">
                            <div className="aa-detail-item">
                              <label>Phone</label>
                              <span>{apt.customerNumber || "N/A"}</span>
                            </div>
                            <div className="aa-detail-item">
                              <label>Doctor</label>
                              <span>
                                {apt.doctorId?.fullName || "N/A"}
                                {apt.doctorId?.specialist
                                  ? ` · ${apt.doctorId.specialist}`
                                  : ""}
                              </span>
                            </div>
                            <div className="aa-detail-item">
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
                            <div className="aa-detail-item">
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
                            <div
                              className="aa-detail-item"
                              style={{ gridColumn: "1 / -1" }}
                            >
                              <label>Description</label>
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
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminAppointments;
