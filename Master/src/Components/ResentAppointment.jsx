import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserAppointments } from "../services/appointmentService";

const ResentAppointment = () => {
  const [appointMentList, setAppointMentList] = useState([]);
  const [allAppointments, setAllAppointments] = useState([]);
  const [time, settime] = useState("");
  const [date, setdate] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const appointments = await getUserAppointments();
      setAllAppointments(appointments);
      setAppointMentList(appointments);
    } catch (error) {
      console.error("Error loading appointments:", error);
      setAllAppointments([]);
      setAppointMentList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let filtered = [...allAppointments];
    if (date) {
      filtered = filtered.filter(
        (apt) =>
          new Date(apt.date).toDateString() === new Date(date).toDateString(),
      );
    }
    if (time) {
      filtered = filtered.filter((apt) => apt.time === time);
    }
    if (activeFilter === "upcoming") {
      filtered = filtered.filter((apt) => {
        const d = new Date(apt.date);
        d.setHours(0, 0, 0, 0);
        return d >= today;
      });
    } else if (activeFilter === "past") {
      filtered = filtered.filter((apt) => {
        const d = new Date(apt.date);
        d.setHours(0, 0, 0, 0);
        return d < today;
      });
    }
    setAppointMentList(filtered);
  };

  const handleReset = () => {
    setdate("");
    settime("");
    setActiveFilter("all");
    setAppointMentList(allAppointments);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  // Strip time from today for date-only comparisons
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const stats = [
    {
      icon: "fas fa-calendar-check",
      label: "Total Appointments",
      value: allAppointments.length,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-check-circle",
      label: "Successful Payments",
      value: allAppointments.filter((a) => a.paymentStatus === "Success")
        .length,
      color: "#4ade80",
    },
    {
      icon: "fas fa-clock",
      label: "Upcoming",
      value: allAppointments.filter((a) => {
        const d = new Date(a.date);
        d.setHours(0, 0, 0, 0);
        return d >= today;
      }).length,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-calendar-times",
      label: "Past Visits",
      value: allAppointments.filter((a) => {
        const d = new Date(a.date);
        d.setHours(0, 0, 0, 0);
        return d < today;
      }).length,
      color: "#c084fc",
    },
  ];

  const getPaymentBadge = (status) => {
    if (status === "Success")
      return {
        bg: "#dcfce7",
        color: "#16a34a",
        icon: "fas fa-check-circle",
        label: "Success",
      };
    if (status === "Failed")
      return {
        bg: "#fee2e2",
        color: "#dc2626",
        icon: "fas fa-times-circle",
        label: "Failed",
      };
    return {
      bg: "#fef9c3",
      color: "#ca8a04",
      icon: "fas fa-hourglass-half",
      label: status || "Pending",
    };
  };

  const getTimeIcon = (t) => {
    if (t === "Morning") return "fas fa-sun";
    if (t === "AfterNoon") return "fas fa-cloud-sun";
    if (t === "Evening") return "fas fa-moon";
    return "fas fa-clock";
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .ra { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ra-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; text-align: center;
          position: relative; overflow: hidden;
        }
        .ra-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .ra-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .ra-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px;
          margin-bottom: 1rem; position: relative;
        }
        .ra-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem); font-weight: 700;
          color: #fff; margin: 0 0 1rem; letter-spacing: -0.02em; position: relative;
        }
        .ra-breadcrumb { display: flex; align-items: center; justify-content: center; gap: 0.5rem; position: relative; }
        .ra-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ra-breadcrumb a:hover { color: #fff; }
        .ra-breadcrumb a.active { color: var(--sky); }
        .ra-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Page body ── */
        .ra-body { background: var(--cream); padding: 4rem 1.5rem 6rem; }
        .ra-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats strip ── */
        .ra-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .ra-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ra-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .ra-stat-icon {
          width: 46px; height: 46px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; flex-shrink: 0;
        }
        .ra-stat-num {
          font-family: 'DM Sans', sans-serif;
          font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1;
        }
        .ra-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter bar ── */
        .ra-filter-card {
          background: #fff; border: 1px solid var(--border); border-radius: 16px;
          padding: 1.5rem 1.75rem; margin-bottom: 2rem;
        }
        .ra-filter-top {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 1.25rem; gap: 1rem; flex-wrap: wrap;
        }
        .ra-filter-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0;
        }
        .ra-quick-tabs { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .ra-quick-tab {
          font-size: 0.78rem; font-weight: 600; padding: 0.35rem 0.85rem;
          border-radius: 100px; border: 1.5px solid var(--border);
          background: #f8fafd; color: var(--muted); cursor: pointer;
          transition: all 0.2s; font-family: 'DM Sans', sans-serif;
        }
        .ra-quick-tab:hover { border-color: var(--sky); color: var(--sky-dark); }
        .ra-quick-tab.active { border-color: var(--navy); background: var(--navy); color: #fff; }

        .ra-filter-row { display: flex; align-items: flex-end; gap: 1rem; flex-wrap: wrap; }
        .ra-filter-field { display: flex; flex-direction: column; gap: 0.35rem; flex: 1; min-width: 160px; }
        .ra-filter-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text); }
        .ra-filter-input-wrap { position: relative; }
        .ra-filter-input-wrap .fi { position: absolute; left: 0.9rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .ra-filter-input {
          width: 100%; height: 44px;
          border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.4rem;
          font-size: 0.855rem; font-family: 'DM Sans', sans-serif;
          color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s;
          appearance: none; box-sizing: border-box;
        }
        .ra-filter-input:focus { border-color: var(--sky); box-shadow: 0 0 0 3px rgba(79,195,247,0.12); background: #fff; }

        .ra-filter-actions { display: flex; gap: 0.6rem; align-items: flex-end; }
        .ra-btn-filter {
          height: 44px; padding: 0 1.4rem;
          background: var(--navy); color: #fff;
          font-weight: 600; font-size: 0.855rem; font-family: 'DM Sans', sans-serif;
          border: none; border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.45rem;
          transition: background 0.2s, transform 0.15s;
          box-shadow: 0 4px 14px rgba(10,37,64,0.18);
        }
        .ra-btn-filter:hover { background: #0d3260; transform: translateY(-1px); }
        .ra-btn-reset {
          height: 44px; padding: 0 1.1rem;
          background: transparent; color: var(--muted);
          font-weight: 600; font-size: 0.855rem; font-family: 'DM Sans', sans-serif;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.4rem;
          transition: all 0.2s;
        }
        .ra-btn-reset:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Results header ── */
        .ra-results-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 1.25rem; gap: 1rem;
        }
        .ra-results-count { font-size: 0.875rem; color: var(--muted); }
        .ra-results-count strong { color: var(--navy); }
        .ra-book-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          background: var(--sky); color: var(--navy); font-weight: 700;
          font-size: 0.84rem; font-family: 'DM Sans', sans-serif;
          padding: 0.6rem 1.2rem; border-radius: 8px; text-decoration: none;
          transition: background 0.2s, transform 0.15s;
        }
        .ra-book-btn:hover { background: #38b2e8; color: var(--navy); transform: translateY(-1px); }

        /* ── Cards view ── */
        .ra-cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
        .ra-appt-card {
          background: #fff; border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .ra-appt-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(10,37,64,0.08); }

        .ra-card-header {
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          padding: 1.1rem 1.3rem;
          display: flex; align-items: center; justify-content: space-between;
        }
        .ra-card-date-badge {
          display: flex; align-items: center; gap: 0.5rem;
          color: rgba(255,255,255,0.85); font-size: 0.8rem; font-weight: 600;
        }
        .ra-card-date-badge i { color: var(--sky); font-size: 0.75rem; }
        .ra-payment-pill {
          display: flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .ra-payment-pill i { font-size: 0.65rem; }

        .ra-card-body { padding: 1.25rem 1.3rem; }
        .ra-card-patient-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0 0 0.2rem;
        }
        .ra-card-phone { font-size: 0.8rem; color: var(--muted); margin: 0 0 1rem; display: flex; align-items: center; gap: 0.35rem; }
        .ra-card-phone i { font-size: 0.7rem; color: var(--sky-dark); }

        .ra-card-row { display: flex; gap: 0.6rem; margin-bottom: 0.6rem; flex-wrap: wrap; }
        .ra-card-tag {
          display: flex; align-items: center; gap: 0.35rem;
          font-size: 0.76rem; font-weight: 500; color: var(--text);
          background: #f0f7ff; padding: 0.3rem 0.65rem; border-radius: 7px;
        }
        .ra-card-tag i { color: var(--sky-dark); font-size: 0.68rem; }

        .ra-card-desc {
          font-size: 0.8rem; color: var(--muted); line-height: 1.55;
          margin: 0.75rem 0 0; padding-top: 0.75rem;
          border-top: 1px solid var(--border);
          display: -webkit-box; -webkit-line-clamp: 2;
          -webkit-box-orient: vertical; overflow: hidden;
        }

        .ra-card-footer {
          padding: 0.75rem 1.3rem; background: #f8fafd;
          border-top: 1px solid var(--border);
          display: flex; align-items: center; gap: 0.5rem;
        }
        .ra-payment-id {
          font-size: 0.72rem; color: var(--muted); font-family: monospace;
          background: #eff4f9; padding: 0.2rem 0.6rem; border-radius: 5px;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;
        }

        /* ── Skeleton loader ── */
        .ra-skeleton-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
        .ra-skeleton-card { border-radius: 16px; overflow: hidden; background: #fff; border: 1px solid var(--border); }
        .ra-skeleton-hd { height: 56px; background: linear-gradient(90deg, #dbe8f4 25%, #eef4fb 50%, #dbe8f4 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
        .ra-skeleton-bd { padding: 1.25rem; }
        .ra-skeleton-line { height: 13px; border-radius: 4px; margin-bottom: 0.7rem; background: linear-gradient(90deg, #e8eef4 25%, #f5f8fc 50%, #e8eef4 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
        .ra-skeleton-line.w60 { width: 60%; }
        .ra-skeleton-line.w40 { width: 40%; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        /* ── Empty state ── */
        .ra-empty { text-align: center; padding: 4rem 1rem; background: #fff; border: 1px solid var(--border); border-radius: 16px; }
        .ra-empty-icon { font-size: 3rem; color: var(--border); display: block; margin-bottom: 1rem; }
        .ra-empty h4 { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; color: var(--navy); margin: 0 0 0.5rem; }
        .ra-empty p { font-size: 0.875rem; color: var(--muted); margin: 0 0 1.5rem; }
        .ra-empty-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          background: var(--navy); color: #fff; font-weight: 600;
          font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          padding: 0.75rem 1.5rem; border-radius: 10px; text-decoration: none;
          transition: background 0.2s;
        }
        .ra-empty-btn:hover { background: #0d3260; color: #fff; }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .ra-stats { grid-template-columns: repeat(2, 1fr); }
          .ra-cards-grid { grid-template-columns: repeat(2, 1fr); }
          .ra-skeleton-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .ra-stats { grid-template-columns: 1fr 1fr; }
          .ra-cards-grid { grid-template-columns: 1fr; }
          .ra-skeleton-grid { grid-template-columns: 1fr; }
          .ra-filter-row { flex-direction: column; }
          .ra-filter-actions { width: 100%; }
          .ra-btn-filter { flex: 1; justify-content: center; }
        }
      `}</style>

      <div className="ra">
        {/* ── Hero ── */}
        <div className="ra-hero">
          <div className="ra-hero-eyebrow">MediCare</div>
          <h1 className="ra-hero-title">My Appointments</h1>
          <div className="ra-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/resentappointment" className="active">
              Recent Appointments
            </Link>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="ra-body">
          <div className="ra-inner">
            {/* ── Stats strip ── */}
            <div className="ra-stats">
              {stats.map((s, i) => (
                <div key={i} className="ra-stat-card">
                  <div
                    className="ra-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="ra-stat-num">{loading ? "0" : s.value}</div>
                    <div className="ra-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filter bar ── */}
            <div className="ra-filter-card">
              <div className="ra-filter-top">
                <h3 className="ra-filter-title">Filter Appointments</h3>
                <div className="ra-quick-tabs">
                  {["all", "upcoming", "past"].map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={`ra-quick-tab${activeFilter === f ? " active" : ""}`}
                      onClick={() => setActiveFilter(f)}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="ra-filter-row">
                <div className="ra-filter-field">
                  <label>Date</label>
                  <div className="ra-filter-input-wrap">
                    <i className="fas fa-calendar fi"></i>
                    <input
                      type="date"
                      className="ra-filter-input"
                      value={date}
                      onChange={(e) => setdate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="ra-filter-field">
                  <label>Time Slot</label>
                  <div className="ra-filter-input-wrap">
                    <i className="fas fa-clock fi"></i>
                    <select
                      className="ra-filter-input"
                      value={time}
                      onChange={(e) => settime(e.target.value)}
                    >
                      <option value="">All Slots</option>
                      <option value="Morning">Morning</option>
                      <option value="AfterNoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                    </select>
                  </div>
                </div>
                <div className="ra-filter-actions">
                  <button className="ra-btn-filter" onClick={handleSubmit}>
                    <i className="fas fa-search"></i> Apply Filter
                  </button>
                  <button className="ra-btn-reset" onClick={handleReset}>
                    <i className="fas fa-undo"></i> Reset
                  </button>
                </div>
              </div>
            </div>

            {/* ── Results header ── */}
            <div className="ra-results-header">
              <p className="ra-results-count">
                Showing <strong>{appointMentList.length}</strong> appointment
                {appointMentList.length !== 1 ? "s" : ""}
              </p>
              <Link to="/appointment" className="ra-book-btn">
                <i className="fas fa-calendar-plus"></i> Book New Appointment
              </Link>
            </div>

            {/* ── Cards ── */}
            {loading ? (
              <div className="ra-skeleton-grid">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="ra-skeleton-card">
                    <div className="ra-skeleton-hd"></div>
                    <div className="ra-skeleton-bd">
                      <div className="ra-skeleton-line"></div>
                      <div className="ra-skeleton-line w60"></div>
                      <div className="ra-skeleton-line w40"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : appointMentList.length === 0 ? (
              <div className="ra-empty">
                <i className="fas fa-calendar-times ra-empty-icon"></i>
                <h4>No Appointments Found</h4>
                <p>
                  No appointments match your filters. Try adjusting your search
                  or book a new one.
                </p>
                <Link to="/appointment" className="ra-empty-btn">
                  <i className="fas fa-calendar-plus"></i> Book an Appointment
                </Link>
              </div>
            ) : (
              <div className="ra-cards-grid">
                {appointMentList.map((item, i) => {
                  const badge = getPaymentBadge(item.paymentStatus);
                  return (
                    <div key={i} className="ra-appt-card">
                      <div className="ra-card-header">
                        <div className="ra-card-date-badge">
                          <i className="fas fa-calendar-alt"></i>
                          {new Date(item.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                        <div
                          className="ra-payment-pill"
                          style={{ background: badge.bg, color: badge.color }}
                        >
                          <i className={badge.icon}></i> {badge.label}
                        </div>
                      </div>

                      <div className="ra-card-body">
                        <h4 className="ra-card-patient-name">{item.name}</h4>
                        <p className="ra-card-phone">
                          <i className="fas fa-phone"></i> {item.customerNumber}
                        </p>
                        <div className="ra-card-row">
                          <span className="ra-card-tag">
                            <i className="fas fa-user-md"></i>
                            Dr. {item.doctorId?.fullName || "N/A"}
                          </span>
                          <span className="ra-card-tag">
                            <i className={getTimeIcon(item.time)}></i>
                            {item.time}
                          </span>
                        </div>
                        <p className="ra-card-desc">{item.description}</p>
                      </div>

                      <div className="ra-card-footer">
                        <i
                          className="fas fa-receipt"
                          style={{ color: "var(--muted)", fontSize: "0.75rem" }}
                        ></i>
                        <span className="ra-payment-id">
                          {item.razorpayPaymentId || "No payment ID"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ResentAppointment;
