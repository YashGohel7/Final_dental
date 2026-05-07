import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getDoctorAppointments } from "../services/appointmentService";
const Swal = require("sweetalert2");

const DoctorPatients = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    paymentStatus: "",
  });

  useEffect(() => {
    loadDoctorPatients();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [patients, filters]);

  const loadDoctorPatients = async () => {
    try {
      const appointmentData = await getDoctorAppointments();
      setAppointments(appointmentData);

      const uniquePatients = [];
      const patientMap = new Map();

      appointmentData.forEach((appointment) => {
        const patientKey = appointment.email;
        if (!patientMap.has(patientKey)) {
          patientMap.set(patientKey, {
            name: appointment.name,
            email: appointment.email,
            phone: appointment.customerNumber,
            totalAppointments: 1,
            lastAppointment: appointment.date,
            appointments: [appointment],
            latestPaymentStatus: appointment.paymentStatus,
          });
          uniquePatients.push(patientMap.get(patientKey));
        } else {
          const existing = patientMap.get(patientKey);
          existing.totalAppointments++;
          existing.appointments.push(appointment);
          if (new Date(appointment.date) > new Date(existing.lastAppointment)) {
            existing.lastAppointment = appointment.date;
            existing.latestPaymentStatus = appointment.paymentStatus;
          }
        }
      });

      setPatients(uniquePatients);
      setLoading(false);
    } catch (error) {
      console.error("Error loading doctor patients:", error);
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error loading patients",
        text: "Please try again later",
      });
    }
  };

  const applyFilters = () => {
    let filtered = [...patients];
    if (filters.search) {
      filtered = filtered.filter(
        (p) =>
          p.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.phone?.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }
    if (filters.paymentStatus) {
      filtered = filtered.filter(
        (p) => p.latestPaymentStatus === filters.paymentStatus,
      );
    }
    setFilteredPatients(filtered);
  };

  const handleFilterChange = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));
  const clearFilters = () => setFilters({ search: "", paymentStatus: "" });

  const getPaymentBadge = (status) => {
    if (status === "Success")
      return { bg: "#dcfce7", color: "#16a34a", icon: "fas fa-check-circle" };
    if (status === "Failed")
      return { bg: "#fee2e2", color: "#dc2626", icon: "fas fa-times-circle" };
    return { bg: "#fef9c3", color: "#ca8a04", icon: "fas fa-hourglass-half" };
  };

  const viewPatientDetails = (patient) => {
    const appointmentsList = patient.appointments
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .map(
        (apt) => `
        <div style="border-bottom:1px solid #e8eef4;padding:10px 0;">
          <strong>Date:</strong> ${new Date(apt.date).toLocaleDateString(
            "en-IN",
            {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            },
          )} at ${apt.time}<br>
          <strong>Description:</strong> ${apt.description}<br>
          <strong>Payment:</strong> <span style="color:${apt.paymentStatus === "Success" ? "#16a34a" : apt.paymentStatus === "Failed" ? "#dc2626" : "#ca8a04"};font-weight:600">${apt.paymentStatus}</span>
        </div>
      `,
      )
      .join("");

    Swal.fire({
      title: "Patient Details",
      html: `
        <div class="text-start">
          <h6 style="color:#1a4a7a;border-bottom:2px solid #4fc3f7;padding-bottom:5px;">Personal Information</h6>
          <p><strong>Name:</strong> ${patient.name}</p>
          <p><strong>Email:</strong> ${patient.email}</p>
          <p><strong>Phone:</strong> ${patient.phone}</p>
          <p><strong>Total Appointments:</strong> ${patient.totalAppointments}</p>
          <p><strong>Last Visit:</strong> ${new Date(
            patient.lastAppointment,
          ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}</p>
          <h6 style="color:#1a4a7a;border-bottom:2px solid #4fc3f7;padding-bottom:5px;margin-top:20px;">Appointment History</h6>
          <div style="max-height:300px;overflow-y:auto;">${appointmentsList}</div>
        </div>
      `,
      width: "700px",
      showCloseButton: true,
      showConfirmButton: false,
    });
  };

  if (loading) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
          .dp-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .dp-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .dp-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="dp-loading">
          <div className="dp-spinner"></div>
          <p>Loading patients…</p>
        </div>
      </>
    );
  }

  const statCards = [
    {
      icon: "fas fa-users",
      label: "Total Patients",
      value: patients.length,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-calendar-check",
      label: "Total Appointments",
      value: appointments.length,
      color: "#4ade80",
    },
    {
      icon: "fas fa-filter",
      label: "Filtered Results",
      value: filteredPatients.length,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-check-circle",
      label: "Paid Patients",
      value: patients.filter((p) => p.latestPaymentStatus === "Success").length,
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

        .dp { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .dp-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .dp-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .dp-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .dp-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .dp-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .dp-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .dp-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .dp-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .dp-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .dp-breadcrumb a:hover { color: #fff; }
        .dp-breadcrumb .active { color: var(--sky); }
        .dp-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .dp-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .dp-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .dp-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .dp-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .dp-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .dp-stat-icon {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.05rem; flex-shrink: 0;
        }
        .dp-stat-num { font-family: 'DM Sans', sans-serif; font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .dp-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter panel ── */
        .dp-filter-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .dp-filter-header {
          padding: 1.1rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; gap: 0.6rem;
        }
        .dp-filter-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .dp-filter-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .dp-filter-body { padding: 1.25rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr auto; gap: 1rem; align-items: end; }

        .dp-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.4rem; }
        .dp-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box;
        }
        .dp-input:focus { border-color: var(--sky); }
        .dp-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; cursor: pointer;
        }
        .dp-select:focus { border-color: var(--sky); }
        .dp-input-wrap { position: relative; }
        .dp-input-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .dp-clear-btn {
          height: 40px; padding: 0 1.1rem;
          background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem; white-space: nowrap;
          transition: all 0.2s;
        }
        .dp-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Patients panel ── */
        .dp-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .dp-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .dp-panel-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .dp-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .dp-panel-count strong { color: var(--navy); }
        .dp-count-pill {
          font-size: 0.72rem; font-weight: 700; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px;
        }

        /* Patient rows */
        .dp-patient-row {
          border-bottom: 1px solid var(--border); transition: background 0.15s;
        }
        .dp-patient-row:last-child { border-bottom: none; }
        .dp-patient-row:hover { background: #fafcff; }
        .dp-patient-main {
          padding: 1.1rem 1.75rem;
          display: grid; grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr auto;
          gap: 1rem; align-items: center;
        }

        .dp-patient-name { font-weight: 600; color: var(--navy); font-size: 0.9rem; margin: 0 0 0.1rem; }
        .dp-patient-email { font-size: 0.75rem; color: var(--muted); margin: 0; }

        .dp-contact-info { font-size: 0.8rem; color: var(--text); line-height: 1.6; }
        .dp-contact-info i { width: 14px; color: var(--sky-dark); font-size: 0.7rem; }

        .dp-visits-badge {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.77rem; font-weight: 600; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.3rem 0.65rem; border-radius: 7px;
        }

        .dp-date-text { font-size: 0.8rem; color: var(--text); font-weight: 500; }

        .dp-pay-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .dp-pay-pill i { font-size: 0.62rem; }

        .dp-row-actions { display: flex; gap: 0.5rem; }
        .dp-action-btn {
          height: 34px; padding: 0 0.75rem; border-radius: 8px; border: none;
          display: flex; align-items: center; gap: 0.35rem;
          cursor: pointer; font-size: 0.76rem; font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }
        .dp-action-btn.view { background: #e8f4fc; color: var(--sky-dark); }
        .dp-action-btn.view:hover { background: var(--sky-dark); color: #fff; }
        .dp-action-btn.history { background: #f0fdf4; color: #16a34a; }
        .dp-action-btn.history:hover { background: #16a34a; color: #fff; }

        /* Empty state */
        .dp-empty { text-align: center; padding: 4rem 1rem; }
        .dp-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .dp-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .dp-patient-main { grid-template-columns: 2fr 1fr 1fr 1fr auto; }
          .dp-patient-main > .dp-contact-info { display: none; }
        }
        @media (max-width: 768px) {
          .dp-stats { grid-template-columns: repeat(2, 1fr); }
          .dp-filter-body { grid-template-columns: 1fr; }
          .dp-patient-main { grid-template-columns: 1fr 1fr auto; }
          .dp-patient-main > .dp-date-text,
          .dp-patient-main > .dp-visits-badge { display: none; }
        }
        @media (max-width: 480px) {
          .dp-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="dp">
        {/* ── Hero ── */}
        <div className="dp-hero">
          <div className="dp-hero-inner">
            <div>
              <div className="dp-hero-greeting">Doctor Portal</div>
              <h1 className="dp-hero-title">My Patients</h1>
              <p className="dp-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="dp-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/doctor/dashboard">Doctor Dashboard</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">My Patients</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="dp-body">
          <div className="dp-inner">
            {/* ── Stats ── */}
            <div className="dp-stats">
              {statCards.map((s, i) => (
                <div key={i} className="dp-stat-card">
                  <div
                    className="dp-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="dp-stat-num">{s.value}</div>
                    <div className="dp-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filters ── */}
            <div className="dp-filter-panel">
              <div className="dp-filter-header">
                <i className="fas fa-sliders-h"></i>
                <h4 className="dp-filter-title">Filters</h4>
              </div>
              <div className="dp-filter-body">
                <div className="dp-field">
                  <label>Search Patient</label>
                  <div className="dp-input-wrap">
                    <i className="fas fa-search"></i>
                    <input
                      type="text"
                      className="dp-input"
                      placeholder="Name, email, or phone…"
                      value={filters.search}
                      onChange={(e) =>
                        handleFilterChange("search", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="dp-field">
                  <label>Latest Payment Status</label>
                  <select
                    className="dp-select"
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
                <div>
                  <button className="dp-clear-btn" onClick={clearFilters}>
                    <i className="fas fa-times"></i> Clear Filters
                  </button>
                </div>
              </div>
            </div>

            {/* ── Patients Table ── */}
            <div className="dp-panel">
              <div className="dp-panel-header">
                <div>
                  <h3 className="dp-panel-title">Patient List</h3>
                  <p className="dp-panel-count">
                    Showing <strong>{filteredPatients.length}</strong> of{" "}
                    {patients.length} total
                  </p>
                </div>
                <span className="dp-count-pill">
                  {filteredPatients.length} patients
                </span>
              </div>

              {filteredPatients.length === 0 ? (
                <div className="dp-empty">
                  <i className="fas fa-users"></i>
                  <p>No patients found matching your criteria.</p>
                </div>
              ) : (
                filteredPatients.map((patient, index) => {
                  const badge = getPaymentBadge(patient.latestPaymentStatus);
                  return (
                    <div key={index} className="dp-patient-row">
                      <div className="dp-patient-main">
                        {/* Name */}
                        <div>
                          <p className="dp-patient-name">{patient.name}</p>
                          <p className="dp-patient-email">{patient.email}</p>
                        </div>

                        {/* Contact */}
                        <div className="dp-contact-info">
                          <div>
                            <i className="fas fa-phone"></i> {patient.phone}
                          </div>
                          <div>
                            <i className="fas fa-envelope"></i> {patient.email}
                          </div>
                        </div>

                        {/* Visits */}
                        <div>
                          <span className="dp-visits-badge">
                            <i className="fas fa-calendar-alt"></i>{" "}
                            {patient.totalAppointments} visits
                          </span>
                        </div>

                        {/* Last visit */}
                        <div className="dp-date-text">
                          {new Date(patient.lastAppointment).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short", year: "numeric" },
                          )}
                        </div>

                        {/* Payment */}
                        <div>
                          <span
                            className="dp-pay-pill"
                            style={{ background: badge.bg, color: badge.color }}
                          >
                            <i className={badge.icon}></i>{" "}
                            {patient.latestPaymentStatus || "Pending"}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="dp-row-actions">
                          <button
                            className="dp-action-btn view"
                            title="View Patient Details"
                            onClick={() => viewPatientDetails(patient)}
                          >
                            <i className="fas fa-eye"></i> View
                          </button>
                          <button
                            className="dp-action-btn history"
                            title="Appointment History"
                            onClick={() => {
                              const rows = patient.appointments
                                .sort(
                                  (a, b) => new Date(b.date) - new Date(a.date),
                                )
                                .map((apt) => {
                                  const b2 =
                                    apt.paymentStatus === "Success"
                                      ? "#dcfce7"
                                      : apt.paymentStatus === "Failed"
                                        ? "#fee2e2"
                                        : "#fef9c3";
                                  const c2 =
                                    apt.paymentStatus === "Success"
                                      ? "#16a34a"
                                      : apt.paymentStatus === "Failed"
                                        ? "#dc2626"
                                        : "#ca8a04";
                                  return `<tr>
                                    <td style="padding:8px 6px;font-size:0.83rem">${new Date(
                                      apt.date,
                                    ).toLocaleDateString("en-IN", {
                                      day: "2-digit",
                                      month: "2-digit",
                                      year: "numeric",
                                    })}</td>
                                    <td style="padding:8px 6px;font-size:0.83rem">${apt.time}</td>
                                    <td style="padding:8px 6px;font-size:0.83rem">${apt.description}</td>
                                    <td style="padding:8px 6px"><span style="background:${b2};color:${c2};padding:2px 10px;border-radius:100px;font-size:0.72rem;font-weight:700">${apt.paymentStatus}</span></td>
                                  </tr>`;
                                })
                                .join("");
                              Swal.fire({
                                title: `${patient.name}'s Appointments`,
                                html: `<div class="table-responsive"><table class="table table-sm"><thead><tr><th>Date</th><th>Time</th><th>Description</th><th>Payment</th></tr></thead><tbody>${rows}</tbody></table></div>`,
                                width: "800px",
                                showCloseButton: true,
                                showConfirmButton: false,
                              });
                            }}
                          >
                            <i className="fas fa-calendar-alt"></i> History
                          </button>
                        </div>
                      </div>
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

export default DoctorPatients;
