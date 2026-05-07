import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getAllPatients,
  deleteUser,
  updateUserStatus,
} from "../services/userService";
const Swal = require("sweetalert2");

const AdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [filters, setFilters] = useState({ status: "", search: "" });
  const [editingPatient, setEditingPatient] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    loadPatients();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [patients, filters]);

  useEffect(() => {
    const close = () => setOpenDropdown(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const loadPatients = async () => {
    try {
      const data = await getAllPatients();
      setPatients(data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading patients:", error);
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
    if (filters.status)
      filtered = filtered.filter((p) => p.status === filters.status);
    if (filters.search)
      filtered = filtered.filter(
        (p) =>
          p.firstName?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.lastName?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.email?.toLowerCase().includes(filters.search.toLowerCase()),
      );
    setFilteredPatients(filtered);
  };

  const handleFilterChange = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));
  const clearFilters = () => setFilters({ status: "", search: "" });

  const handleDeletePatient = async (patientId) => {
    try {
      await deleteUser(patientId);
      setPatients((prev) => prev.filter((p) => p._id !== patientId));
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Patient deleted successfully.",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error deleting patient",
        text: "Please try again later",
      });
    }
  };

  const confirmDelete = (id) => {
    Swal.fire({
      title: "Delete this patient?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#7a94aa",
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) handleDeletePatient(id);
    });
  };

  const handleStatusChange = async (patientId, newStatus) => {
    try {
      await updateUserStatus(patientId, newStatus);
      setPatients((prev) =>
        prev.map((p) =>
          p._id === patientId ? { ...p, status: newStatus } : p,
        ),
      );
      Swal.fire({
        icon: "success",
        title: "Status Updated",
        text: `Status set to ${newStatus}`,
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

  const handleEditPatient = (patient) => {
    setEditingPatient({
      ...patient,
      firstName: patient.firstName || "",
      lastName: patient.lastName || "",
      email: patient.email || "",
      status: patient.status || "Available",
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    try {
      await updateUserStatus(editingPatient._id, editingPatient.status);
      setPatients((prev) =>
        prev.map((p) => (p._id === editingPatient._id ? editingPatient : p)),
      );
      setShowEditModal(false);
      setEditingPatient(null);
      Swal.fire({
        icon: "success",
        title: "Patient Updated",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error updating patient",
        text: "Please try again later",
      });
    }
  };

  const getStatusBadge = (status) => {
    if (status === "Available")
      return { bg: "#dcfce7", color: "#16a34a", icon: "fas fa-check-circle" };
    return { bg: "#fee2e2", color: "#dc2626", icon: "fas fa-times-circle" };
  };

  if (loading) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap');
          .ap-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .ap-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .ap-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="ap-loading">
          <div className="ap-spinner"></div>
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
      icon: "fas fa-check-circle",
      label: "Available",
      value: patients.filter((p) => p.status === "Available").length,
      color: "#4ade80",
    },
    {
      icon: "fas fa-times-circle",
      label: "Unavailable",
      value: patients.filter((p) => p.status === "Unavailable").length,
      color: "#f87171",
    },
    {
      icon: "fas fa-filter",
      label: "Filtered Results",
      value: filteredPatients.length,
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

        .ap { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .ap-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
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
        .ap-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .ap-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .ap-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .ap-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .ap-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .ap-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .ap-breadcrumb a:hover { color: #fff; }
        .ap-breadcrumb .active { color: var(--sky); }
        .ap-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .ap-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .ap-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .ap-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .ap-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .ap-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .ap-stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.05rem; flex-shrink: 0; }
        .ap-stat-num { font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .ap-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter panel ── */
        .ap-filter-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .ap-filter-header { padding: 1.1rem 1.75rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 0.6rem; }
        .ap-filter-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .ap-filter-title { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0; }
        .ap-filter-body { padding: 1.25rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr auto; gap: 1rem; align-items: end; }
        .ap-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.4rem; }
        .ap-input-wrap { position: relative; }
        .ap-input-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .ap-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box;
        }
        .ap-input:focus { border-color: var(--sky); }
        .ap-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; cursor: pointer;
        }
        .ap-select:focus { border-color: var(--sky); }
        .ap-clear-btn {
          height: 40px; padding: 0 1.1rem; background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem; white-space: nowrap; transition: all 0.2s;
        }
        .ap-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Panel ── */
        .ap-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .ap-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .ap-panel-title { font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0; }
        .ap-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .ap-panel-count strong { color: var(--navy); }
        .ap-count-pill { font-size: 0.72rem; font-weight: 700; color: var(--sky-dark); background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px; }

        /* Rows */
        .ap-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        .ap-row:last-child { border-bottom: none; }
        .ap-row:hover { background: #fafcff; }
        .ap-row-main {
          padding: 1rem 1.75rem;
          display: grid; grid-template-columns: 2.2fr 1.5fr 1fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }

        /* Avatar */
        .ap-avatar {
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg, #1a4a7a, #0e6eaa);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 0.82rem; font-weight: 700;
          font-family: 'Cormorant Garamond', serif; flex-shrink: 0;
        }
        .ap-patient-info { display: flex; align-items: center; gap: 0.75rem; }
        .ap-patient-name { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.1rem; }
        .ap-patient-email { font-size: 0.73rem; color: var(--muted); margin: 0; }

        .ap-contact-line { font-size: 0.8rem; color: var(--text); margin: 0 0 0.2rem; display: flex; align-items: center; gap: 0.4rem; }
        .ap-contact-line i { color: var(--sky-dark); font-size: 0.68rem; width: 12px; }
        .ap-contact-line:last-child { margin: 0; }

        .ap-status-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700;
          padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .ap-status-pill i { font-size: 0.62rem; }

        .ap-date { font-size: 0.8rem; color: var(--text); font-weight: 500; }
        .ap-date small { display: block; font-size: 0.68rem; color: var(--muted); font-weight: 400; margin-top: 0.1rem; }

        /* Row actions */
        .ap-row-actions { display: flex; gap: 0.4rem; align-items: center; }
        .ap-action-btn {
          width: 32px; height: 32px; border-radius: 8px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.75rem; transition: all 0.2s; flex-shrink: 0;
        }
        .ap-action-btn.expand { background: #e8f4fc; color: var(--sky-dark); }
        .ap-action-btn.expand:hover { background: var(--sky-dark); color: #fff; }
        .ap-action-btn.view { background: #f0f7ff; color: var(--sky-dark); }
        .ap-action-btn.view:hover { background: var(--sky-dark); color: #fff; }
        .ap-action-btn.edit { background: #f0fdf4; color: #16a34a; }
        .ap-action-btn.edit:hover { background: #16a34a; color: #fff; }
        .ap-action-btn.toggle { background: #fef9c3; color: #ca8a04; }
        .ap-action-btn.toggle:hover { background: #ca8a04; color: #fff; }
        .ap-action-btn.delete { background: #fee2e2; color: #dc2626; }
        .ap-action-btn.delete:hover { background: #dc2626; color: #fff; }

        /* Status dropdown */
        .ap-dropdown-wrap { position: relative; }
        .ap-dropdown {
          position: absolute; right: 0; top: calc(100% + 6px);
          background: #fff; border: 1px solid var(--border);
          border-radius: 10px; box-shadow: 0 8px 24px rgba(10,37,64,0.12);
          min-width: 160px; z-index: 200; overflow: hidden;
        }
        .ap-dropdown-item {
          padding: 0.6rem 1rem; font-size: 0.82rem; font-weight: 500;
          color: var(--text); cursor: pointer; display: flex; align-items: center;
          gap: 0.6rem; transition: background 0.15s; border: none; background: none;
          width: 100%; text-align: left;
        }
        .ap-dropdown-item:hover { background: #f8fafd; }
        .ap-dropdown-item i { width: 12px; font-size: 0.7rem; }

        /* Expanded detail */
        .ap-row-detail {
          padding: 0 1.75rem 1rem;
          background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .ap-detail-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; padding-top: 0.85rem; }
        .ap-detail-item label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.2rem; }
        .ap-detail-item span { font-size: 0.845rem; color: var(--navy); font-weight: 500; }

        /* Empty state */
        .ap-empty { text-align: center; padding: 4rem 1rem; }
        .ap-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .ap-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ── Edit Modal ── */
        .ap-modal-overlay {
          position: fixed; inset: 0; background: rgba(10,37,64,0.55);
          display: flex; align-items: center; justify-content: center;
          z-index: 1000; padding: 1rem; backdrop-filter: blur(2px);
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .ap-modal {
          background: #fff; border-radius: 20px; width: 100%; max-width: 580px;
          box-shadow: 0 24px 64px rgba(10,37,64,0.2);
          animation: slideUp 0.25s ease;
        }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
        .ap-modal-header {
          padding: 1.5rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
        }
        .ap-modal-title { font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-weight: 700; color: var(--navy); margin: 0; }
        .ap-modal-close {
          width: 34px; height: 34px; border-radius: 8px; border: 1.5px solid var(--border);
          background: transparent; color: var(--muted); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; transition: all 0.2s;
        }
        .ap-modal-close:hover { background: #fee2e2; color: #dc2626; border-color: #fecaca; }
        .ap-modal-body { padding: 1.5rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; }
        .ap-modal-field { display: flex; flex-direction: column; gap: 0.4rem; }
        .ap-modal-field.full { grid-column: 1 / -1; }
        .ap-modal-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); }
        .ap-modal-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; box-sizing: border-box; width: 100%;
        }
        .ap-modal-input:focus { border-color: var(--sky); background: #fff; }
        .ap-modal-input[readOnly] { color: var(--muted); cursor: default; }
        .ap-modal-input[readOnly]:focus { border-color: var(--border); background: #f8fafd; }
        .ap-modal-textarea {
          border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0.65rem 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--muted); background: #f8fafd;
          outline: none; resize: none; min-height: 72px; box-sizing: border-box; width: 100%;
        }
        .ap-modal-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; box-sizing: border-box; cursor: pointer; width: 100%;
        }
        .ap-modal-select:focus { border-color: var(--sky); }
        .ap-modal-footer {
          padding: 1.25rem 1.75rem; border-top: 1px solid var(--border);
          display: flex; justify-content: flex-end; gap: 0.75rem;
        }
        .ap-modal-cancel {
          height: 40px; padding: 0 1.25rem; background: transparent; color: var(--muted);
          font-size: 0.84rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer; transition: all 0.2s;
        }
        .ap-modal-cancel:hover { border-color: var(--navy); color: var(--navy); }
        .ap-modal-save {
          height: 40px; padding: 0 1.5rem;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #fff; font-size: 0.84rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: none; border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.4rem;
          transition: opacity 0.2s, transform 0.15s;
        }
        .ap-modal-save:hover { opacity: 0.9; transform: translateY(-1px); }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .ap-row-main { grid-template-columns: 2fr 1.2fr 1fr 1fr auto; }
          .ap-row-main > .ap-contact-wrap { display: none; }
          .ap-detail-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .ap-stats { grid-template-columns: repeat(2, 1fr); }
          .ap-filter-body { grid-template-columns: 1fr; }
          .ap-row-main { grid-template-columns: 2fr 1fr 1fr auto; }
          .ap-row-main > .ap-date { display: none; }
          .ap-modal-body { grid-template-columns: 1fr; }
          .ap-modal-field.full { grid-column: 1; }
        }
        @media (max-width: 480px) {
          .ap-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="ap">
        {/* ── Hero ── */}
        <div className="ap-hero">
          <div className="ap-hero-inner">
            <div>
              <div className="ap-hero-greeting">Admin Portal</div>
              <h1 className="ap-hero-title">Manage Patients</h1>
              <p className="ap-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="ap-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/admin/dashboard">Admin Dashboard</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">Patients</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="ap-body">
          <div className="ap-inner">
            {/* ── Stats ── */}
            <div className="ap-stats">
              {statCards.map((s, i) => (
                <div key={i} className="ap-stat-card">
                  <div
                    className="ap-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="ap-stat-num">{s.value}</div>
                    <div className="ap-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filters ── */}
            <div className="ap-filter-panel">
              <div className="ap-filter-header">
                <i className="fas fa-sliders-h"></i>
                <h4 className="ap-filter-title">Filters</h4>
              </div>
              <div className="ap-filter-body">
                <div className="ap-field">
                  <label>Status</label>
                  <select
                    className="ap-select"
                    value={filters.status}
                    onChange={(e) =>
                      handleFilterChange("status", e.target.value)
                    }
                  >
                    <option value="">All Statuses</option>
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </div>
                <div className="ap-field">
                  <label>Search</label>
                  <div className="ap-input-wrap">
                    <i className="fas fa-search"></i>
                    <input
                      type="text"
                      className="ap-input"
                      placeholder="Name or email…"
                      value={filters.search}
                      onChange={(e) =>
                        handleFilterChange("search", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <button className="ap-clear-btn" onClick={clearFilters}>
                    <i className="fas fa-times"></i> Clear
                  </button>
                </div>
              </div>
            </div>

            {/* ── Patients panel ── */}
            <div className="ap-panel">
              <div className="ap-panel-header">
                <div>
                  <h3 className="ap-panel-title">All Patients</h3>
                  <p className="ap-panel-count">
                    Showing <strong>{filteredPatients.length}</strong> of{" "}
                    {patients.length} total
                  </p>
                </div>
                <span className="ap-count-pill">
                  {filteredPatients.length} results
                </span>
              </div>

              {filteredPatients.length === 0 ? (
                <div className="ap-empty">
                  <i className="fas fa-users"></i>
                  <p>No patients found matching your criteria.</p>
                </div>
              ) : (
                filteredPatients.map((patient, i) => {
                  const badge = getStatusBadge(patient.status);
                  const isExpanded = expandedRow === i;
                  const initials =
                    `${patient.firstName?.[0] || ""}${patient.lastName?.[0] || ""}`.toUpperCase() ||
                    "PT";

                  return (
                    <div key={patient._id || i} className="ap-row">
                      <div
                        className="ap-row-main"
                        onClick={() => setExpandedRow(isExpanded ? null : i)}
                      >
                        {/* Patient info */}
                        <div className="ap-patient-info">
                          <div className="ap-avatar">{initials}</div>
                          <div>
                            <p className="ap-patient-name">
                              {patient.firstName} {patient.lastName}
                            </p>
                            <p className="ap-patient-email">{patient.email}</p>
                          </div>
                        </div>

                        {/* Contact */}
                        <div className="ap-contact-wrap">
                          <p className="ap-contact-line">
                            <i className="fas fa-phone"></i>
                            {patient.number || "N/A"}
                          </p>
                          <p className="ap-contact-line">
                            <i className="fas fa-map-marker-alt"></i>
                            {patient.address
                              ? patient.address.substring(0, 22) +
                                (patient.address.length > 22 ? "…" : "")
                              : "N/A"}
                          </p>
                        </div>

                        {/* Status */}
                        <div>
                          <span
                            className="ap-status-pill"
                            style={{ background: badge.bg, color: badge.color }}
                          >
                            <i className={badge.icon}></i>{" "}
                            {patient.status || "N/A"}
                          </span>
                        </div>

                        {/* Joined */}
                        <div className="ap-date">
                          {new Date(patient.createdAt).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short", year: "numeric" },
                          )}
                          <small>Joined</small>
                        </div>

                        {/* Last Activity */}
                        <div className="ap-date">
                          {new Date(
                            patient.updatedAt || patient.createdAt,
                          ).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                          <small>Last activity</small>
                        </div>

                        {/* Actions */}
                        <div
                          className="ap-row-actions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            className="ap-action-btn expand"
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
                            className="ap-action-btn view"
                            title="View Details"
                            onClick={() => {
                              const b = getStatusBadge(patient.status);
                              Swal.fire({
                                title: `${patient.firstName} ${patient.lastName}`,
                                html: `
                                  <div class="text-start" style="font-family:'DM Sans',sans-serif">
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Email:</strong> ${patient.email}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Phone:</strong> ${patient.number || "N/A"}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Address:</strong> ${patient.address || "N/A"}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Gender:</strong> ${patient.gender || "N/A"}</p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Status:</strong> <span style="background:${b.bg};color:${b.color};padding:2px 10px;border-radius:100px;font-size:0.78rem;font-weight:700">${patient.status || "N/A"}</span></p>
                                    <p style="margin:0 0 8px"><strong style="color:#0a2540">Joined:</strong> ${new Date(patient.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                                    <p style="margin:0"><strong style="color:#0a2540">Last Activity:</strong> ${new Date(patient.updatedAt || patient.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                                  </div>
                                `,
                                width: "520px",
                                showCloseButton: true,
                                showConfirmButton: false,
                              });
                            }}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button
                            className="ap-action-btn edit"
                            title="Edit Patient"
                            onClick={() => handleEditPatient(patient)}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <div className="ap-dropdown-wrap">
                            <button
                              className="ap-action-btn toggle"
                              title="Change Status"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenDropdown(openDropdown === i ? null : i);
                              }}
                            >
                              <i className="fas fa-toggle-on"></i>
                            </button>
                            {openDropdown === i && (
                              <div className="ap-dropdown">
                                {[
                                  {
                                    status: "Available",
                                    icon: "fas fa-check-circle",
                                    color: "#16a34a",
                                    label: "Set Available",
                                  },
                                  {
                                    status: "Unavailable",
                                    icon: "fas fa-times-circle",
                                    color: "#dc2626",
                                    label: "Set Unavailable",
                                  },
                                ].map((opt) => (
                                  <button
                                    key={opt.status}
                                    className="ap-dropdown-item"
                                    onClick={() => {
                                      handleStatusChange(
                                        patient._id,
                                        opt.status,
                                      );
                                      setOpenDropdown(null);
                                    }}
                                  >
                                    <i
                                      className={opt.icon}
                                      style={{ color: opt.color }}
                                    ></i>{" "}
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                          <button
                            className="ap-action-btn delete"
                            title="Delete Patient"
                            onClick={() => confirmDelete(patient._id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="ap-row-detail">
                          <div className="ap-detail-grid">
                            <div className="ap-detail-item">
                              <label>Phone</label>
                              <span>{patient.number || "N/A"}</span>
                            </div>
                            <div className="ap-detail-item">
                              <label>Gender</label>
                              <span style={{ textTransform: "capitalize" }}>
                                {patient.gender || "N/A"}
                              </span>
                            </div>
                            <div className="ap-detail-item">
                              <label>Joined</label>
                              <span>
                                {new Date(patient.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  },
                                )}
                              </span>
                            </div>
                            <div className="ap-detail-item">
                              <label>Last Activity</label>
                              <span>
                                {new Date(
                                  patient.updatedAt || patient.createdAt,
                                ).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                            <div
                              className="ap-detail-item"
                              style={{ gridColumn: "1 / -1" }}
                            >
                              <label>Address</label>
                              <span>
                                {patient.address || "No address provided."}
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

      {/* ── Edit Modal ── */}
      {showEditModal && editingPatient && (
        <div
          className="ap-modal-overlay"
          onClick={() => setShowEditModal(false)}
        >
          <div className="ap-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ap-modal-header">
              <h3 className="ap-modal-title">Edit Patient</h3>
              <button
                className="ap-modal-close"
                onClick={() => setShowEditModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="ap-modal-body">
              <div className="ap-modal-field">
                <label>First Name</label>
                <input
                  type="text"
                  className="ap-modal-input"
                  value={editingPatient.firstName}
                  readOnly
                />
              </div>
              <div className="ap-modal-field">
                <label>Last Name</label>
                <input
                  type="text"
                  className="ap-modal-input"
                  value={editingPatient.lastName || ""}
                  readOnly
                />
              </div>
              <div className="ap-modal-field">
                <label>Email</label>
                <input
                  type="email"
                  className="ap-modal-input"
                  value={editingPatient.email}
                  readOnly
                />
              </div>
              <div className="ap-modal-field">
                <label>Phone</label>
                <input
                  type="text"
                  className="ap-modal-input"
                  value={editingPatient.number || ""}
                  readOnly
                />
              </div>
              <div className="ap-modal-field">
                <label>Status</label>
                <select
                  className="ap-modal-select"
                  value={editingPatient.status}
                  onChange={(e) =>
                    setEditingPatient({
                      ...editingPatient,
                      status: e.target.value,
                    })
                  }
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </div>
              <div className="ap-modal-field">
                <label>Gender</label>
                <input
                  type="text"
                  className="ap-modal-input"
                  value={editingPatient.gender || ""}
                  readOnly
                  style={{ textTransform: "capitalize" }}
                />
              </div>
              <div className="ap-modal-field full">
                <label>Address</label>
                <textarea
                  className="ap-modal-textarea"
                  value={editingPatient.address || ""}
                  readOnly
                />
              </div>
            </div>
            <div className="ap-modal-footer">
              <button
                className="ap-modal-cancel"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button className="ap-modal-save" onClick={handleSaveEdit}>
                <i className="fas fa-save"></i> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPatients;
