import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllContacts, updateContact } from "../services/contactService";
import { getToken } from "../services/authService";
const Swal = require("sweetalert2");

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [filters, setFilters] = useState({ status: "", search: "" });

  useEffect(() => {
    loadContacts();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [contacts, filters]);

  const token = getToken();

  const loadContacts = async () => {
    try {
      const data = await getAllContacts(token);
      setContacts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading contacts:", error);
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error loading messages",
        text: "Please try again later",
      });
    }
  };

  const applyFilters = () => {
    let filtered = [...contacts];
    if (filters.status)
      filtered = filtered.filter((c) => c.status === filters.status);
    if (filters.search)
      filtered = filtered.filter(
        (c) =>
          c.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
          c.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
          c.subject?.toLowerCase().includes(filters.search.toLowerCase()),
      );
    setFilteredContacts(filtered);
  };

  const handleFilterChange = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));
  const clearFilters = () => setFilters({ status: "", search: "" });

  const handleStatusChange = async (contactId, newStatus) => {
    try {
      await updateContact(contactId, newStatus, token);
      setContacts((prev) =>
        prev.map((c) =>
          c._id === contactId ? { ...c, status: newStatus } : c,
        ),
      );
      Swal.fire({
        icon: "success",
        title: "Status Updated",
        text: `Marked as ${newStatus}`,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error updating status",
        text: "Please try again later",
      });
    }
  };

  const getStatusBadge = (status) => {
    if (status === "Responded")
      return { bg: "#dcfce7", color: "#16a34a", icon: "fas fa-check-circle" };
    return { bg: "#fef9c3", color: "#ca8a04", icon: "fas fa-hourglass-half" };
  };

  if (loading) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
          .ac-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .ac-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .ac-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="ac-loading">
          <div className="ac-spinner"></div>
          <p>Loading messages…</p>
        </div>
      </>
    );
  }

  const statCards = [
    {
      icon: "fas fa-envelope",
      label: "Total Messages",
      value: contacts.length,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-hourglass-half",
      label: "Pending",
      value: contacts.filter((c) => c.status === "Pending").length,
      color: "#fbbf24",
    },
    {
      icon: "fas fa-check-circle",
      label: "Responded",
      value: contacts.filter((c) => c.status === "Responded").length,
      color: "#4ade80",
    },
    {
      icon: "fas fa-filter",
      label: "Filtered Results",
      value: filteredContacts.length,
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

        .ac { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ac-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .ac-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .ac-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .ac-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .ac-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .ac-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .ac-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .ac-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .ac-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ac-breadcrumb a:hover { color: #fff; }
        .ac-breadcrumb .active { color: var(--sky); }
        .ac-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .ac-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .ac-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .ac-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .ac-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ac-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .ac-stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.05rem; flex-shrink: 0; }
        .ac-stat-num { font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .ac-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter panel ── */
        .ac-filter-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .ac-filter-header { padding: 1.1rem 1.75rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 0.6rem; }
        .ac-filter-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .ac-filter-title { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0; }
        .ac-filter-body { padding: 1.25rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr auto; gap: 1rem; align-items: end; }
        .ac-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.4rem; }
        .ac-input-wrap { position: relative; }
        .ac-input-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .ac-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box;
        }
        .ac-input:focus { border-color: var(--sky); }
        .ac-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; cursor: pointer;
        }
        .ac-select:focus { border-color: var(--sky); }
        .ac-clear-btn {
          height: 40px; padding: 0 1.1rem; background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem; white-space: nowrap; transition: all 0.2s;
        }
        .ac-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Panel ── */
        .ac-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .ac-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .ac-panel-title { font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0; }
        .ac-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .ac-panel-count strong { color: var(--navy); }
        .ac-count-pill { font-size: 0.72rem; font-weight: 700; color: var(--sky-dark); background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px; }

        /* Rows */
        .ac-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        .ac-row:last-child { border-bottom: none; }
        .ac-row:hover { background: #fafcff; }
        .ac-row-main {
          padding: 1rem 1.75rem;
          display: grid; grid-template-columns: 2fr 1.8fr 1.4fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }

        /* Sender avatar */
        .ac-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #0e6eaa, #4fc3f7);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 0.8rem; font-weight: 700;
          font-family: 'Cormorant Garamond', serif; flex-shrink: 0;
        }
        .ac-sender-info { display: flex; align-items: center; gap: 0.75rem; }
        .ac-sender-name { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.1rem; }
        .ac-sender-email { font-size: 0.73rem; color: var(--muted); margin: 0; }

        .ac-subject { font-size: 0.845rem; font-weight: 600; color: var(--navy); margin: 0 0 0.1rem; }
        .ac-subject-unread { color: var(--navy); }
        .ac-preview { font-size: 0.73rem; color: var(--muted); margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 220px; }

        .ac-status-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .ac-status-pill i { font-size: 0.62rem; }

        .ac-date { font-size: 0.8rem; color: var(--text); font-weight: 500; }
        .ac-date small { display: block; font-size: 0.68rem; color: var(--muted); font-weight: 400; margin-top: 0.1rem; }

        /* Row actions */
        .ac-row-actions { display: flex; gap: 0.4rem; align-items: center; }
        .ac-action-btn {
          width: 32px; height: 32px; border-radius: 8px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.75rem; transition: all 0.2s; flex-shrink: 0;
        }
        .ac-action-btn.expand { background: #e8f4fc; color: var(--sky-dark); }
        .ac-action-btn.expand:hover { background: var(--sky-dark); color: #fff; }
        .ac-action-btn.view { background: #f0f7ff; color: var(--sky-dark); }
        .ac-action-btn.view:hover { background: var(--sky-dark); color: #fff; }
        .ac-action-btn.reply { background: #f0fdf4; color: #16a34a; }
        .ac-action-btn.reply:hover { background: #16a34a; color: #fff; }
        .ac-action-btn.mark { background: #fef9c3; color: #ca8a04; }
        .ac-action-btn.mark:hover { background: #ca8a04; color: #fff; }

        /* Expanded message */
        .ac-row-detail {
          padding: 0 1.75rem 1.25rem;
          background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .ac-detail-header { display: flex; align-items: center; justify-content: space-between; padding-top: 1rem; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.75rem; }
        .ac-detail-meta { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
        .ac-detail-meta-item { font-size: 0.78rem; color: var(--muted); display: flex; align-items: center; gap: 0.35rem; }
        .ac-detail-meta-item i { font-size: 0.7rem; color: var(--sky-dark); }
        .ac-detail-meta-item strong { color: var(--navy); }
        .ac-message-body {
          background: #fff; border: 1px solid var(--border); border-radius: 12px;
          padding: 1rem 1.25rem; font-size: 0.875rem; color: var(--text);
          line-height: 1.7; white-space: pre-wrap;
        }
        .ac-detail-actions { display: flex; gap: 0.6rem; margin-top: 0.85rem; }
        .ac-respond-btn {
          height: 36px; padding: 0 1.1rem;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #fff; font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: none; border-radius: 8px; cursor: pointer;
          display: flex; align-items: center; gap: 0.4rem;
          transition: opacity 0.2s, transform 0.15s;
        }
        .ac-respond-btn:hover { opacity: 0.9; transform: translateY(-1px); }
        .ac-pending-btn {
          height: 36px; padding: 0 1.1rem; background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 8px; cursor: pointer;
          display: flex; align-items: center; gap: 0.4rem; transition: all 0.2s;
        }
        .ac-pending-btn:hover { border-color: #ca8a04; color: #ca8a04; }

        /* Unread dot */
        .ac-unread-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--sky); flex-shrink: 0;
          box-shadow: 0 0 0 2px rgba(79,195,247,0.25);
        }

        /* Empty state */
        .ac-empty { text-align: center; padding: 4rem 1rem; }
        .ac-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .ac-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .ac-row-main { grid-template-columns: 2fr 1.6fr 1fr 1fr auto; }
          .ac-row-main > .ac-date-col { display: none; }
          .ac-detail-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .ac-stats { grid-template-columns: repeat(2, 1fr); }
          .ac-filter-body { grid-template-columns: 1fr; }
          .ac-row-main { grid-template-columns: 2fr 1fr 1fr auto; }
          .ac-row-main > .ac-subject-col { display: none; }
        }
        @media (max-width: 480px) {
          .ac-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="ac">
        {/* ── Hero ── */}
        <div className="ac-hero">
          <div className="ac-hero-inner">
            <div>
              <div className="ac-hero-greeting">Admin Portal</div>
              <h1 className="ac-hero-title">Contact Messages</h1>
              <p className="ac-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="ac-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/admin/dashboard">Admin Dashboard</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">Contact Messages</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="ac-body">
          <div className="ac-inner">
            {/* ── Stats ── */}
            <div className="ac-stats">
              {statCards.map((s, i) => (
                <div key={i} className="ac-stat-card">
                  <div
                    className="ac-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="ac-stat-num">{s.value}</div>
                    <div className="ac-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filters ── */}
            <div className="ac-filter-panel">
              <div className="ac-filter-header">
                <i className="fas fa-sliders-h"></i>
                <h4 className="ac-filter-title">Filters</h4>
              </div>
              <div className="ac-filter-body">
                <div className="ac-field">
                  <label>Status</label>
                  <select
                    className="ac-select"
                    value={filters.status}
                    onChange={(e) =>
                      handleFilterChange("status", e.target.value)
                    }
                  >
                    <option value="">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Responded">Responded</option>
                  </select>
                </div>
                <div className="ac-field">
                  <label>Search</label>
                  <div className="ac-input-wrap">
                    <i className="fas fa-search"></i>
                    <input
                      type="text"
                      className="ac-input"
                      placeholder="Name, email or subject…"
                      value={filters.search}
                      onChange={(e) =>
                        handleFilterChange("search", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <button className="ac-clear-btn" onClick={clearFilters}>
                    <i className="fas fa-times"></i> Clear
                  </button>
                </div>
              </div>
            </div>

            {/* ── Messages panel ── */}
            <div className="ac-panel">
              <div className="ac-panel-header">
                <div>
                  <h3 className="ac-panel-title">All Messages</h3>
                  <p className="ac-panel-count">
                    Showing <strong>{filteredContacts.length}</strong> of{" "}
                    {contacts.length} total
                  </p>
                </div>
                <span className="ac-count-pill">
                  {filteredContacts.length} results
                </span>
              </div>

              {filteredContacts.length === 0 ? (
                <div className="ac-empty">
                  <i className="fas fa-envelope-open"></i>
                  <p>No messages found matching your criteria.</p>
                </div>
              ) : (
                filteredContacts.map((contact, i) => {
                  const badge = getStatusBadge(contact.status);
                  const isExpanded = expandedRow === i;
                  const initials =
                    contact.name
                      ?.split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase() || "CN";
                  const isPending = contact.status === "Pending";

                  return (
                    <div key={contact._id || i} className="ac-row">
                      <div
                        className="ac-row-main"
                        onClick={() => setExpandedRow(isExpanded ? null : i)}
                      >
                        {/* Sender */}
                        <div className="ac-sender-info">
                          {isPending && <div className="ac-unread-dot"></div>}
                          <div className="ac-avatar">{initials}</div>
                          <div>
                            <p className="ac-sender-name">{contact.name}</p>
                            <p className="ac-sender-email">{contact.email}</p>
                          </div>
                        </div>

                        {/* Subject + preview */}
                        <div className="ac-subject-col">
                          <p className="ac-subject">{contact.subject}</p>
                          <p className="ac-preview">{contact.message}</p>
                        </div>

                        {/* Status */}
                        <div>
                          <span
                            className="ac-status-pill"
                            style={{ background: badge.bg, color: badge.color }}
                          >
                            <i className={badge.icon}></i> {contact.status}
                          </span>
                        </div>

                        {/* Received */}
                        <div className="ac-date ac-date-col">
                          {new Date(contact.createdAt).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short", year: "numeric" },
                          )}
                          <small>
                            {new Date(contact.createdAt).toLocaleTimeString(
                              "en-IN",
                              { hour: "2-digit", minute: "2-digit" },
                            )}
                          </small>
                        </div>

                        {/* Actions */}
                        <div
                          className="ac-row-actions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            className="ac-action-btn expand"
                            title="Toggle Message"
                            onClick={() =>
                              setExpandedRow(isExpanded ? null : i)
                            }
                          >
                            <i
                              className={`fas fa-chevron-${isExpanded ? "up" : "down"}`}
                            ></i>
                          </button>
                          <button
                            className="ac-action-btn view"
                            title="View Full Message"
                            onClick={() => {
                              const b = getStatusBadge(contact.status);
                              Swal.fire({
                                title: contact.subject,
                                html: `
                                  <div class="text-start" style="font-family:'DM Sans',sans-serif">
                                    <p style="margin:0 0 6px"><strong style="color:#0a2540">From:</strong> ${contact.name}</p>
                                    <p style="margin:0 0 6px"><strong style="color:#0a2540">Email:</strong> ${contact.email}</p>
                                    <p style="margin:0 0 12px"><strong style="color:#0a2540">Status:</strong> <span style="background:${b.bg};color:${b.color};padding:2px 10px;border-radius:100px;font-size:0.78rem;font-weight:700">${contact.status}</span></p>
                                    <div style="background:#f8fafd;border:1px solid #e8eef4;border-radius:10px;padding:0.85rem 1rem;font-size:0.875rem;color:#3d5166;line-height:1.7;white-space:pre-wrap">${contact.message}</div>
                                    <p style="margin:0.75rem 0 0;font-size:0.75rem;color:#7a94aa">Received: ${new Date(contact.createdAt).toLocaleString("en-IN")}</p>
                                  </div>
                                `,
                                width: "580px",
                                showCloseButton: true,
                                showConfirmButton: false,
                              });
                            }}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button
                            className="ac-action-btn reply"
                            title="Reply via Email"
                            onClick={() => {
                              window.location.href = `mailto:${contact.email}?subject=Re: ${encodeURIComponent(contact.subject)}`;
                            }}
                          >
                            <i className="fas fa-reply"></i>
                          </button>
                          {isPending ? (
                            <button
                              className="ac-action-btn mark"
                              title="Mark as Responded"
                              onClick={() =>
                                handleStatusChange(contact._id, "Responded")
                              }
                            >
                              <i className="fas fa-check"></i>
                            </button>
                          ) : (
                            <button
                              className="ac-action-btn"
                              style={{
                                background: "#fef9c3",
                                color: "#ca8a04",
                              }}
                              title="Mark as Pending"
                              onClick={() =>
                                handleStatusChange(contact._id, "Pending")
                              }
                            >
                              <i className="fas fa-undo"></i>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Expanded message */}
                      {isExpanded && (
                        <div className="ac-row-detail">
                          <div className="ac-detail-header">
                            <div className="ac-detail-meta">
                              <span className="ac-detail-meta-item">
                                <i className="fas fa-user"></i>
                                <strong>{contact.name}</strong>
                              </span>
                              <span className="ac-detail-meta-item">
                                <i className="fas fa-envelope"></i>
                                <strong>{contact.email}</strong>
                              </span>
                              <span className="ac-detail-meta-item">
                                <i className="fas fa-clock"></i>
                                {new Date(contact.createdAt).toLocaleString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  },
                                )}
                              </span>
                            </div>
                            <span
                              className="ac-status-pill"
                              style={{
                                background: badge.bg,
                                color: badge.color,
                              }}
                            >
                              <i className={badge.icon}></i> {contact.status}
                            </span>
                          </div>
                          <div className="ac-message-body">
                            {contact.message}
                          </div>
                          <div className="ac-detail-actions">
                            <button
                              className="ac-respond-btn"
                              onClick={() => {
                                window.location.href = `mailto:${contact.email}?subject=Re: ${encodeURIComponent(contact.subject)}`;
                              }}
                            >
                              <i className="fas fa-reply"></i> Reply via Email
                            </button>
                            {isPending ? (
                              <button
                                className="ac-pending-btn"
                                onClick={() =>
                                  handleStatusChange(contact._id, "Responded")
                                }
                              >
                                <i className="fas fa-check"></i> Mark as
                                Responded
                              </button>
                            ) : (
                              <button
                                className="ac-pending-btn"
                                onClick={() =>
                                  handleStatusChange(contact._id, "Pending")
                                }
                              >
                                <i className="fas fa-undo"></i> Revert to
                                Pending
                              </button>
                            )}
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

export default AdminContacts;
