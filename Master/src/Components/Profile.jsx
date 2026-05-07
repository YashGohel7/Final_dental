import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
const Swal = require("sweetalert2");

const API_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api/users"
    : "/api/users";

const Profile = () => {
  const [status, setStatus] = useState("");
  const [userDetails, setUserDetails] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ fullName: "", number: "" });
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("userdetails");
    if (userData) {
      const parsed = JSON.parse(userData);
      setUserDetails(parsed);
      setStatus(parsed.status || "Available");
      setEditForm({
        fullName: parsed.fullName || "",
        number: parsed.number || parsed.Number || "",
      });
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    const updated = { ...userDetails, status: newStatus };
    setUserDetails(updated);
    localStorage.setItem("userdetails", JSON.stringify(updated));

    const formData = new FormData();
    formData.append("status", newStatus);
    formData.append("id", localStorage.getItem("id"));

    axios
      .post("http://localhost:5000/update/status", formData, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        if (res.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Status Updated",
            text: "Your availability has been updated successfully.",
            showConfirmButton: false,
            timer: 1600,
          });
        }
      });
  };

  const handleEditChange = (e) => {
    setEditForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveProfile = async () => {
    if (!editForm.fullName.trim()) {
      Swal.fire({ icon: "warning", title: "Name cannot be empty." });
      return;
    }
    setSaving(true);
    try {
      const token = localStorage.getItem("userToken");
      const userId = localStorage.getItem("id") || userDetails._id;
      const res = await axios.put(
        `${API_URL}/${userId}/profile`,
        {
          fullName: editForm.fullName.trim(),
          number: editForm.number.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      const updated = { ...userDetails, ...res.data };
      setUserDetails(updated);
      localStorage.setItem("userdetails", JSON.stringify(updated));
      setIsEditing(false);
      Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        showConfirmButton: false,
        timer: 1600,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: err.response?.data?.message || "Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditForm({
      fullName: userDetails.fullName || "",
      number: userDetails.number || userDetails.Number || "",
    });
    setIsEditing(false);
  };

  const getRoleLabel = (admin) => {
    if (admin === "2")
      return { label: "Super Admin", color: "#c084fc", bg: "#f3e8ff" };
    if (admin === "1")
      return { label: "Doctor", color: "#0a7bbf", bg: "#e0f2fe" };
    return { label: "Patient", color: "#16a34a", bg: "#dcfce7" };
  };

  const getInitial = () =>
    (userDetails?.fullName || "U").charAt(0).toUpperCase();

  if (!userDetails) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap');
          .pf-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .pf-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .pf-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="pf-loading">
          <div className="pf-spinner"></div>
          <p>Loading your profile…</p>
        </div>
      </>
    );
  }

  const role = getRoleLabel(userDetails.admin);
  const isDoctor = userDetails.admin === "1";
  const isAdmin = userDetails.admin === "2";

  const staticFields = [
    {
      icon: "far fa-envelope",
      label: "Email Address",
      value: userDetails.email,
    },
    {
      icon: "fas fa-venus-mars",
      label: "Gender",
      value: userDetails.gender
        ? userDetails.gender.charAt(0).toUpperCase() +
          userDetails.gender.slice(1)
        : null,
    },
    ...(userDetails.address
      ? [
          {
            icon: "fas fa-map-marker-alt",
            label: "Address",
            value: userDetails.address,
            full: true,
          },
        ]
      : []),
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,500&display=swap');

        :root {
          --navy: #0a2540; --navy-mid: #1a4a7a; --sky: #4fc3f7; --sky-dark: #0a7bbf;
          --cream: #faf8f5; --text: #3d5166; --muted: #7a94aa; --border: #e8eef4;
        }

        .pf { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .pf-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; text-align: center; position: relative; overflow: hidden;
        }
        .pf-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .pf-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream); clip-path: ellipse(55% 100% at 50% 100%);
        }
        .pf-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 1rem; position: relative;
        }
        .pf-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.4rem, 5vw, 3.5rem); font-weight: 700;
          color: #fff; margin: 0 0 1rem; letter-spacing: -0.02em; position: relative;
        }
        .pf-breadcrumb { display: flex; align-items: center; justify-content: center; gap: 0.5rem; position: relative; }
        .pf-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .pf-breadcrumb a:hover { color: #fff; }
        .pf-breadcrumb a.active { color: var(--sky); }
        .pf-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .pf-body { background: var(--cream); padding: 4rem 1.5rem 6rem; }
        .pf-inner { max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: 300px 1fr; gap: 2rem; align-items: start; }

        /* ── Left card ── */
        .pf-left-card {
          background: #fff; border: 1px solid var(--border); border-radius: 20px; overflow: hidden;
          box-shadow: 0 4px 24px rgba(10,37,64,0.07); position: sticky; top: 2rem;
        }
        .pf-left-banner { background: linear-gradient(135deg, #0a2540, #1a6fa8); height: 80px; }
        .pf-avatar-wrap {
          display: flex; flex-direction: column; align-items: center;
          padding: 0 1.5rem 1.75rem; margin-top: -50px;
        }
        .pf-avatar {
          width: 100px; height: 100px; border-radius: 50%;
          border: 4px solid #fff; box-shadow: 0 4px 20px rgba(10,37,64,0.15);
          object-fit: cover; display: block;
        }
        .pf-avatar-initials {
          width: 100px; height: 100px; border-radius: 50%;
          border: 4px solid #fff; box-shadow: 0 4px 20px rgba(10,37,64,0.15);
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Cormorant Garamond', serif; font-size: 2.4rem; font-weight: 700; color: var(--sky);
        }
        .pf-name {
          font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-weight: 700;
          color: var(--navy); margin: 0.85rem 0 0.25rem; text-align: center;
          transition: color 0.2s;
        }
        .pf-name.editing { color: var(--sky-dark); }
        .pf-role-pill {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.75rem; font-weight: 700; padding: 0.28rem 0.75rem;
          border-radius: 100px; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 0.6rem;
        }
        .pf-email-small { font-size: 0.78rem; color: var(--muted); margin: 0 0 1.25rem; text-align: center; word-break: break-all; }

        /* Status */
        .pf-status-wrap { width: 100%; padding: 1rem 1.5rem; border-top: 1px solid var(--border); box-sizing: border-box; }
        .pf-status-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text); margin-bottom: 0.5rem; display: block; }
        .pf-status-select-wrap { position: relative; }
        .pf-status-select-wrap i { position: absolute; left: 0.9rem; top: 50%; transform: translateY(-50%); pointer-events: none; font-size: 0.55rem; }
        .pf-status-select {
          width: 100%; height: 44px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 1rem 0 2.5rem; font-size: 0.875rem; font-family: 'DM Sans', sans-serif;
          color: var(--navy); background: #f8fafd; outline: none; appearance: none;
          transition: border-color 0.2s; box-sizing: border-box; cursor: pointer;
        }
        .pf-status-select:focus { border-color: var(--sky); }
        .pf-status-indicator { display: flex; align-items: center; gap: 0.45rem; font-size: 0.78rem; font-weight: 600; margin-top: 0.5rem; }
        .pf-status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .pf-status-dot.available { background: #16a34a; box-shadow: 0 0 0 3px #dcfce7; }
        .pf-status-dot.unavailable { background: #dc2626; box-shadow: 0 0 0 3px #fee2e2; }

        /* Quick stats */
        .pf-quick-stats { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--border); }
        .pf-quick-stat { padding: 1rem; text-align: center; border-right: 1px solid var(--border); }
        .pf-quick-stat:last-child { border-right: none; }
        .pf-quick-stat-num { font-family: 'DM Sans', sans-serif; font-size: 1.3rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .pf-quick-stat-label { font-size: 0.68rem; color: var(--muted); margin-top: 0.2rem; }

        /* ── Right card ── */
        .pf-right-card {
          background: #fff; border: 1px solid var(--border); border-radius: 20px; overflow: hidden;
          box-shadow: 0 4px 24px rgba(10,37,64,0.07);
          transition: box-shadow 0.2s;
        }
        .pf-right-card.editing { box-shadow: 0 4px 24px rgba(10,37,64,0.07), 0 0 0 2px rgba(79,195,247,0.25); }

        .pf-card-header {
          padding: 1.5rem 2rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          flex-wrap: wrap;
        }
        .pf-card-header-title { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 700; color: var(--navy); margin: 0; }
        .pf-card-header-sub { font-size: 0.8rem; color: var(--muted); margin: 0.2rem 0 0; }

        /* Buttons */
        .pf-header-actions { display: flex; gap: 0.6rem; flex-shrink: 0; }
        .pf-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          font-size: 0.8rem; font-weight: 600; padding: 0.45rem 0.95rem;
          border-radius: 8px; cursor: pointer; border: none;
          font-family: 'DM Sans', sans-serif; transition: all 0.2s;
        }
        .pf-btn-edit { background: #e8f4fc; color: var(--sky-dark); border: 1px solid #c8def0; }
        .pf-btn-edit:hover { background: var(--sky-dark); color: #fff; border-color: var(--sky-dark); }
        .pf-btn-save { background: var(--navy); color: #fff; }
        .pf-btn-save:hover:not(:disabled) { background: #0d3260; }
        .pf-btn-save:disabled { opacity: 0.6; cursor: not-allowed; }
        .pf-btn-cancel { background: #f4f6f8; color: var(--muted); border: 1px solid var(--border); }
        .pf-btn-cancel:hover { background: #e8eef4; color: var(--text); }

        /* Edit notice */
        .pf-edit-notice {
          margin: 1rem 2rem 0;
          padding: 0.75rem 1rem; background: #fffbeb; border: 1px solid #fcd34d;
          border-radius: 10px; align-items: center; gap: 0.6rem;
          font-size: 0.8rem; color: #92400e; animation: fadeIn 0.25s ease;
        }
        .pf-edit-notice i { color: #f59e0b; flex-shrink: 0; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }

        /* Specialist banner */
        .pf-specialist-section {
          margin: 1.75rem 2rem 0;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          border-radius: 14px; padding: 1.4rem 1.5rem;
          display: flex; align-items: center; gap: 1.25rem;
        }
        .pf-spec-icon {
          width: 48px; height: 48px; border-radius: 12px;
          background: rgba(79,195,247,0.2); display: flex; align-items: center;
          justify-content: center; color: var(--sky); font-size: 1.1rem; flex-shrink: 0;
        }
        .pf-spec-label { font-size: 0.72rem; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 0.06em; margin: 0 0 0.2rem; }
        .pf-spec-value { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 700; color: #fff; margin: 0 0 0.15rem; }
        .pf-spec-position { font-size: 0.8rem; color: rgba(255,255,255,0.6); margin: 0; }

        /* Fields */
        .pf-fields { padding: 1.75rem 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .pf-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .pf-field.full { grid-column: 1 / -1; }
        .pf-field-label {
          display: flex; align-items: center; gap: 0.4rem;
          font-size: 0.72rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.05em; color: var(--muted);
        }
        .pf-field-label i { color: var(--sky-dark); font-size: 0.68rem; }
        .pf-field-label .pf-editable-tag {
          margin-left: auto; font-size: 0.65rem; font-weight: 600;
          color: var(--sky-dark); background: #e8f4fc;
          padding: 0.1rem 0.45rem; border-radius: 4px; letter-spacing: 0;
        }
        .pf-field-value {
          font-size: 0.925rem; font-weight: 500; color: var(--navy);
          padding: 0.6rem 0.85rem; background: #f8fafd;
          border: 1px solid var(--border); border-radius: 9px; line-height: 1.4;
        }
        .pf-field-value.empty { color: var(--muted); font-style: italic; font-weight: 400; }
        .pf-edit-input {
          width: 100%; font-size: 0.925rem; font-weight: 500; color: var(--navy);
          padding: 0.6rem 0.85rem; background: #fff;
          border: 1.5px solid var(--sky); border-radius: 9px;
          outline: none; font-family: 'DM Sans', sans-serif; box-sizing: border-box;
          box-shadow: 0 0 0 3px rgba(79,195,247,0.1);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .pf-edit-input:focus { border-color: var(--sky-dark); box-shadow: 0 0 0 3px rgba(10,123,191,0.12); }
        .pf-field-readonly {
          font-size: 0.925rem; font-weight: 500;
          padding: 0.6rem 0.85rem; background: #f0f4f8;
          border: 1px solid var(--border); border-radius: 9px; line-height: 1.4;
          color: var(--muted);
        }

        /* Divider */
        .pf-divider { height: 1px; background: var(--border); margin: 0 2rem 1.75rem; }

        /* Security */
        .pf-security {
          margin: 0 2rem 1.75rem; background: #f8fafd; border: 1px solid var(--border);
          border-radius: 12px; padding: 1.1rem 1.25rem;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .pf-security-left { display: flex; align-items: center; gap: 0.75rem; }
        .pf-security-icon {
          width: 38px; height: 38px; border-radius: 10px;
          background: #fff; border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky-dark); font-size: 0.85rem; flex-shrink: 0;
        }
        .pf-security-title { font-size: 0.85rem; font-weight: 600; color: var(--navy); margin: 0 0 0.1rem; }
        .pf-security-sub { font-size: 0.75rem; color: var(--muted); margin: 0; }
        .pf-change-pw-btn {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.78rem; font-weight: 600; color: var(--sky-dark);
          background: #e8f4fc; border: 1px solid #c8def0;
          border-radius: 8px; padding: 0.4rem 0.85rem;
          text-decoration: none; transition: all 0.2s; white-space: nowrap;
          font-family: 'DM Sans', sans-serif;
        }
        .pf-change-pw-btn:hover { background: var(--sky-dark); color: #fff; border-color: var(--sky-dark); }

        @media (max-width: 768px) {
          .pf-inner { grid-template-columns: 1fr; }
          .pf-left-card { position: static; }
          .pf-fields { grid-template-columns: 1fr; }
          .pf-field.full { grid-column: auto; }
          .pf-card-header { flex-direction: column; align-items: flex-start; }
          .pf-specialist-section { flex-direction: column; }
        }
      `}</style>

      <div className="pf">
        {/* ── Hero ── */}
        <div className="pf-hero">
          <div className="pf-hero-eyebrow">MediCare</div>
          <h1 className="pf-hero-title">My Profile</h1>
          <div className="pf-breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">
              <i className="fas fa-chevron-right"></i>
            </span>
            <Link to="/profile" className="active">
              Profile
            </Link>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="pf-body">
          <div className="pf-inner">
            {/* ── Left card ── */}
            <div className="pf-left-card">
              <div className="pf-left-banner"></div>
              <div className="pf-avatar-wrap">
                {userDetails.image ? (
                  <img
                    className="pf-avatar"
                    src={`http://localhost:5000/${userDetails.image}`}
                    alt="Profile"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="pf-avatar-initials">{getInitial()}</div>
                )}
                <h2 className={`pf-name${isEditing ? " editing" : ""}`}>
                  {isEditing ? editForm.fullName || "—" : userDetails.fullName}
                </h2>
                <div
                  className="pf-role-pill"
                  style={{ background: role.bg, color: role.color }}
                >
                  {role.label}
                </div>
                <p className="pf-email-small">{userDetails.email}</p>
              </div>

              {(isDoctor || isAdmin) && (
                <div className="pf-status-wrap">
                  <span className="pf-status-label">Availability Status</span>
                  <div className="pf-status-select-wrap">
                    <i
                      className="fas fa-circle"
                      style={{
                        color: status === "Available" ? "#16a34a" : "#dc2626",
                      }}
                    ></i>
                    <select
                      className="pf-status-select"
                      value={status}
                      onChange={handleStatusChange}
                    >
                      <option value="Available">Available</option>
                      <option value="Unavailable">Unavailable</option>
                    </select>
                  </div>
                  <div className="pf-status-indicator">
                    <div
                      className={`pf-status-dot ${status === "Available" ? "available" : "unavailable"}`}
                    ></div>
                    <span
                      style={{
                        color: status === "Available" ? "#16a34a" : "#dc2626",
                      }}
                    >
                      Currently {status}
                    </span>
                  </div>
                </div>
              )}

              {isDoctor && (
                <div className="pf-quick-stats">
                  <div className="pf-quick-stat">
                    <div className="pf-quick-stat-num">18+</div>
                    <div className="pf-quick-stat-label">Yrs. Exp.</div>
                  </div>
                  <div className="pf-quick-stat">
                    <div className="pf-quick-stat-num">★ 4.9</div>
                    <div className="pf-quick-stat-label">Rating</div>
                  </div>
                </div>
              )}
            </div>

            {/* ── Right card ── */}
            <div className={`pf-right-card${isEditing ? " editing" : ""}`}>
              <div className="pf-card-header">
                <div>
                  <h3 className="pf-card-header-title">Personal Information</h3>
                  <p className="pf-card-header-sub">
                    {isEditing
                      ? "Editing your name and phone number"
                      : "Your account details and contact information"}
                  </p>
                </div>
                <div className="pf-header-actions">
                  {isEditing ? (
                    <>
                      <button
                        className="pf-btn pf-btn-cancel"
                        onClick={handleCancelEdit}
                      >
                        <i className="fas fa-times"></i> Cancel
                      </button>
                      <button
                        className="pf-btn pf-btn-save"
                        onClick={handleSaveProfile}
                        disabled={saving}
                      >
                        {saving ? (
                          <>
                            <i className="fas fa-spinner fa-spin"></i> Saving…
                          </>
                        ) : (
                          <>
                            <i className="fas fa-check"></i> Save Changes
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <button
                      className="pf-btn pf-btn-edit"
                      onClick={() => setIsEditing(true)}
                    >
                      <i className="fas fa-pencil-alt"></i> Edit Profile
                    </button>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="pf-edit-notice">
                  <i className="fas fa-info-circle"></i>
                  &nbsp;You can update your <strong>name</strong> and{" "}
                  <strong>phone number</strong>. Other fields are managed by the
                  admin.
                </div>
              )}

              {isDoctor && userDetails.specialist && (
                <div className="pf-specialist-section">
                  <div className="pf-spec-icon">
                    <i className="fas fa-stethoscope"></i>
                  </div>
                  <div>
                    <p className="pf-spec-label">Specialty</p>
                    <p className="pf-spec-value">{userDetails.specialist}</p>
                    <p className="pf-spec-position">
                      {userDetails.position || "Dental Specialist"}
                    </p>
                  </div>
                  {userDetails.licenseNumber && (
                    <div style={{ marginLeft: "auto", textAlign: "right" }}>
                      <p className="pf-spec-label">License No.</p>
                      <p className="pf-spec-value" style={{ fontSize: "1rem" }}>
                        {userDetails.licenseNumber}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="pf-fields">
                {/* Editable: Full Name */}
                <div className="pf-field">
                  <div className="pf-field-label">
                    <i className="fas fa-user"></i> Full Name
                    {isEditing && (
                      <span className="pf-editable-tag">Editable</span>
                    )}
                  </div>
                  {isEditing ? (
                    <input
                      className="pf-edit-input"
                      name="fullName"
                      value={editForm.fullName}
                      onChange={handleEditChange}
                      placeholder="Enter your full name"
                      autoFocus
                    />
                  ) : (
                    <div
                      className={`pf-field-value${!userDetails.fullName ? " empty" : ""}`}
                    >
                      {userDetails.fullName || "Not provided"}
                    </div>
                  )}
                </div>

                {/* Editable: Phone */}
                <div className="pf-field">
                  <div className="pf-field-label">
                    <i className="fas fa-phone-alt"></i> Phone Number
                    {isEditing && (
                      <span className="pf-editable-tag">Editable</span>
                    )}
                  </div>
                  {isEditing ? (
                    <input
                      className="pf-edit-input"
                      name="number"
                      value={editForm.number}
                      onChange={handleEditChange}
                      placeholder="Enter phone number"
                      type="tel"
                    />
                  ) : (
                    <div
                      className={`pf-field-value${!userDetails.number ? " empty" : ""}`}
                    >
                      {userDetails.number || "Not provided"}
                    </div>
                  )}
                </div>

                {/* Static fields */}
                {staticFields.map((f, i) => (
                  <div key={i} className={`pf-field${f.full ? " full" : ""}`}>
                    <div className="pf-field-label">
                      <i className={f.icon}></i> {f.label}
                    </div>
                    {isEditing ? (
                      <div className="pf-field-readonly">
                        {f.value || "Not provided"}
                      </div>
                    ) : (
                      <div
                        className={`pf-field-value${!f.value ? " empty" : ""}`}
                      >
                        {f.value || "Not provided"}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="pf-divider"></div>

              <div className="pf-security">
                <div className="pf-security-left">
                  <div className="pf-security-icon">
                    <i className="fas fa-lock"></i>
                  </div>
                  <div>
                    <p className="pf-security-title">Password</p>
                    <p className="pf-security-sub">
                      Last changed — update regularly for security
                    </p>
                  </div>
                </div>
                <Link to="/forgot-password" className="pf-change-pw-btn">
                  <i className="fas fa-key"></i> Change Password
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
