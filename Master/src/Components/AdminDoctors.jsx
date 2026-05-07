import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getAllDoctors,
  deleteUser,
  updateUserStatus,
  addDoctor,
} from "../services/userService";
import { SPECIALIZATIONS } from "../constants/specializations";

const Swal = require("sweetalert2");

// ─── Default form state ───────────────────────────────────────────────────────
const EMPTY_DOCTOR = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  gender: "",
  number: "",
  address: "",
  specialist: "",
  position: "",
  licenseNumber: "",
  status: "Available",
};

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [filters, setFilters] = useState({
    status: "",
    specialist: "",
    search: "",
  });
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // ── Add Doctor modal state ──
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDoctor, setNewDoctor] = useState(EMPTY_DOCTOR);
  const [addErrors, setAddErrors] = useState({});
  const [addLoading, setAddLoading] = useState(false);
  const [showAddPassword, setShowAddPassword] = useState(false);
  const [showAddConfirm, setShowAddConfirm] = useState(false);

  useEffect(() => {
    loadDoctors();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [doctors, filters]);

  useEffect(() => {
    const close = () => setOpenDropdown(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const loadDoctors = async () => {
    try {
      const data = await getAllDoctors();
      setDoctors(data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading doctors:", error);
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error loading doctors",
        text: "Please try again later",
      });
    }
  };

  const applyFilters = () => {
    let filtered = [...doctors];
    if (filters.status)
      filtered = filtered.filter((d) => d.status === filters.status);
    if (filters.specialist)
      filtered = filtered.filter((d) => d.specialist === filters.specialist);
    if (filters.search)
      filtered = filtered.filter(
        (d) =>
          d.fullName?.toLowerCase().includes(filters.search.toLowerCase()) ||
          d.email?.toLowerCase().includes(filters.search.toLowerCase()),
      );
    setFilteredDoctors(filtered);
  };

  const handleFilterChange = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));
  const clearFilters = () =>
    setFilters({ status: "", specialist: "", search: "" });

  const handleDeleteDoctor = async (doctorId) => {
    try {
      await deleteUser(doctorId);
      setDoctors((prev) => prev.filter((d) => d._id !== doctorId));
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Doctor deleted successfully.",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error deleting doctor",
        text: "Please try again later",
      });
    }
  };

  const confirmDelete = (id) => {
    Swal.fire({
      title: "Delete this doctor?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#7a94aa",
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) handleDeleteDoctor(id);
    });
  };

  const handleStatusChange = async (doctorId, newStatus) => {
    try {
      await updateUserStatus(doctorId, newStatus);
      setDoctors((prev) =>
        prev.map((d) => (d._id === doctorId ? { ...d, status: newStatus } : d)),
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

  const handleEditDoctor = (doctor) => {
    setEditingDoctor({
      ...doctor,
      fullName: doctor.fullName || "",
      email: doctor.email || "",
      specialist: doctor.specialist || "",
      status: doctor.status || "Available",
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    try {
      await updateUserStatus(editingDoctor._id, editingDoctor.status);
      setDoctors((prev) =>
        prev.map((d) => (d._id === editingDoctor._id ? editingDoctor : d)),
      );
      setShowEditModal(false);
      setEditingDoctor(null);
      Swal.fire({
        icon: "success",
        title: "Doctor Updated",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error updating doctor",
        text: "Please try again later",
      });
    }
  };

  // ── Add Doctor handlers ────────────────────────────────────────────────────
  const handleAddFieldChange = (e) => {
    const { name, value } = e.target;
    setNewDoctor((prev) => ({ ...prev, [name]: value }));
    if (addErrors[name]) setAddErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateAddForm = () => {
    const errs = {};
    if (!newDoctor.fullName.trim()) errs.fullName = "Full name is required.";
    if (!newDoctor.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newDoctor.email))
      errs.email = "Enter a valid email.";
    if (!newDoctor.password) errs.password = "Password is required.";
    else if (newDoctor.password.length < 8)
      errs.password = "At least 8 characters.";
    if (newDoctor.confirmPassword !== newDoctor.password)
      errs.confirmPassword = "Passwords do not match.";
    if (!newDoctor.specialist.trim())
      errs.specialist = "Specialist is required.";
    return errs;
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    const errs = validateAddForm();
    if (Object.keys(errs).length > 0) {
      setAddErrors(errs);
      return;
    }

    setAddLoading(true);
    try {
      const { confirmPassword, ...payload } = newDoctor;
      const created = await addDoctor(payload);
      setDoctors((prev) => [created, ...prev]);
      setShowAddModal(false);
      setNewDoctor(EMPTY_DOCTOR);
      setAddErrors({});
      Swal.fire({
        icon: "success",
        title: "Doctor Added!",
        text: `Dr. ${created.fullName} has been added successfully.`,
        timer: 2500,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Failed to Add Doctor",
        text: err.response?.data?.message || "Please try again later.",
      });
    } finally {
      setAddLoading(false);
    }
  };

  const openAddModal = () => {
    setNewDoctor(EMPTY_DOCTOR);
    setAddErrors({});
    setShowAddModal(true);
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
          .adr-loading { min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: #faf8f5; font-family: 'DM Sans', sans-serif; }
          .adr-spinner { width: 44px; height: 44px; border: 3px solid #e8eef4; border-top-color: #4fc3f7; border-radius: 50%; animation: spin 0.8s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          .adr-loading p { color: #7a94aa; font-size: 0.9rem; margin: 0; }
        `}</style>
        <div className="adr-loading">
          <div className="adr-spinner"></div>
          <p>Loading doctors…</p>
        </div>
      </>
    );
  }

  const statCards = [
    {
      icon: "fas fa-user-md",
      label: "Total Doctors",
      value: doctors.length,
      color: "#4fc3f7",
    },
    {
      icon: "fas fa-check-circle",
      label: "Available",
      value: doctors.filter((d) => d.status === "Available").length,
      color: "#4ade80",
    },
    {
      icon: "fas fa-times-circle",
      label: "Unavailable",
      value: doctors.filter((d) => d.status === "Unavailable").length,
      color: "#f87171",
    },
    {
      icon: "fas fa-filter",
      label: "Filtered Results",
      value: filteredDoctors.length,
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

        .adr { font-family: 'DM Sans', sans-serif; color: var(--text); overflow-x: hidden; }

        /* ── Hero ── */
        .adr-hero {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 60%, #0e6eaa 100%);
          padding: 4rem 1rem 5.5rem; position: relative; overflow: hidden;
        }
        .adr-hero::before {
          content: ''; position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        .adr-hero::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
          height: 60px; background: var(--cream); clip-path: ellipse(55% 100% at 50% 100%);
        }
        .adr-hero-inner {
          max-width: 1280px; margin: 0 auto; padding: 0 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 2rem; flex-wrap: wrap; position: relative;
        }
        .adr-hero-greeting {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          color: var(--sky); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.35rem 0.85rem; border-radius: 100px; margin-bottom: 0.75rem;
        }
        .adr-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
          color: #fff; margin: 0 0 0.5rem; letter-spacing: -0.02em;
        }
        .adr-hero-sub { font-size: 0.875rem; color: rgba(255,255,255,0.6); margin: 0; }
        .adr-breadcrumb { display: flex; align-items: center; gap: 0.5rem; }
        .adr-breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: color 0.2s; }
        .adr-breadcrumb a:hover { color: #fff; }
        .adr-breadcrumb .active { color: var(--sky); }
        .adr-breadcrumb .sep { color: rgba(255,255,255,0.3); font-size: 0.7rem; }

        /* ── Body ── */
        .adr-body { background: var(--cream); padding: 3.5rem 1.5rem 6rem; }
        .adr-inner { max-width: 1280px; margin: 0 auto; }

        /* ── Stats ── */
        .adr-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 2.5rem; }
        .adr-stat-card {
          background: #fff; border: 1px solid var(--border); border-radius: 14px;
          padding: 1.4rem 1.5rem; display: flex; align-items: center; gap: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .adr-stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(10,37,64,0.07); }
        .adr-stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.05rem; flex-shrink: 0; }
        .adr-stat-num { font-size: 2rem; font-weight: 700; color: var(--navy); line-height: 1; }
        .adr-stat-label { font-size: 0.75rem; color: var(--muted); font-weight: 500; margin-top: 0.1rem; }

        /* ── Filter panel ── */
        .adr-filter-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06); margin-bottom: 2rem;
        }
        .adr-filter-header { padding: 1.1rem 1.75rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 0.6rem; }
        .adr-filter-header i { color: var(--sky-dark); font-size: 0.85rem; }
        .adr-filter-title { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 700; color: var(--navy); margin: 0; }
        .adr-filter-body { padding: 1.25rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 1rem; align-items: end; }
        .adr-field label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.4rem; }
        .adr-input-wrap { position: relative; }
        .adr-input-wrap i { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9eb3c2; font-size: 0.75rem; pointer-events: none; }
        .adr-input {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.3rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box;
        }
        .adr-input:focus { border-color: var(--sky); }
        .adr-select {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; width: 100%; box-sizing: border-box; cursor: pointer;
        }
        .adr-select:focus { border-color: var(--sky); }
        .adr-clear-btn {
          height: 40px; padding: 0 1.1rem; background: transparent; color: var(--muted);
          font-size: 0.8rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.35rem; white-space: nowrap; transition: all 0.2s;
        }
        .adr-clear-btn:hover { border-color: var(--navy); color: var(--navy); }

        /* ── Panel ── */
        .adr-panel {
          background: #fff; border: 1px solid var(--border); border-radius: 18px;
          overflow: hidden; box-shadow: 0 4px 24px rgba(10,37,64,0.06);
        }
        .adr-panel-header {
          padding: 1.4rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
        }
        .adr-panel-title { font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; font-weight: 700; color: var(--navy); margin: 0; }
        .adr-panel-count { font-size: 0.78rem; color: var(--muted); margin: 0; }
        .adr-panel-count strong { color: var(--navy); }
        .adr-panel-header-right { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
        .adr-count-pill { font-size: 0.72rem; font-weight: 700; color: var(--sky-dark); background: #e8f4fc; padding: 0.25rem 0.75rem; border-radius: 100px; }

        /* ── Add Doctor Button ── */
        .adr-add-btn {
          height: 40px; padding: 0 1.2rem;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #fff; border: none; border-radius: 10px;
          font-size: 0.84rem; font-weight: 600; font-family: 'DM Sans', sans-serif;
          cursor: pointer; display: flex; align-items: center; gap: 0.45rem;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 3px 12px rgba(10,37,64,0.18); white-space: nowrap;
        }
        .adr-add-btn:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(10,37,64,0.22); }

        /* Doctor rows */
        .adr-row { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        .adr-row:last-child { border-bottom: none; }
        .adr-row:hover { background: #fafcff; }
        .adr-row-main {
          padding: 1rem 1.75rem;
          display: grid; grid-template-columns: 2.2fr 1.5fr 1.2fr 1fr 1fr auto;
          gap: 1rem; align-items: center; cursor: pointer;
        }
        .adr-avatar {
          width: 38px; height: 38px; border-radius: 50%;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 0.9rem; font-weight: 700;
          font-family: 'Cormorant Garamond', serif; flex-shrink: 0;
        }
        .adr-doc-info { display: flex; align-items: center; gap: 0.75rem; }
        .adr-doc-name { font-weight: 600; color: var(--navy); font-size: 0.875rem; margin: 0 0 0.1rem; }
        .adr-doc-email { font-size: 0.73rem; color: var(--muted); margin: 0; }
        .adr-contact-line { font-size: 0.8rem; color: var(--text); margin: 0 0 0.2rem; display: flex; align-items: center; gap: 0.4rem; }
        .adr-contact-line i { color: var(--sky-dark); font-size: 0.68rem; width: 12px; }
        .adr-contact-line:last-child { margin: 0; }
        .adr-spec-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700; color: var(--sky-dark);
          background: #e8f4fc; padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .adr-status-pill {
          display: inline-flex; align-items: center; gap: 0.3rem;
          font-size: 0.72rem; font-weight: 700; padding: 0.25rem 0.65rem; border-radius: 100px;
        }
        .adr-status-pill i { font-size: 0.62rem; }
        .adr-joined { font-size: 0.8rem; color: var(--text); font-weight: 500; }
        .adr-row-actions { display: flex; gap: 0.4rem; align-items: center; }
        .adr-action-btn {
          width: 32px; height: 32px; border-radius: 8px; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 0.75rem; transition: all 0.2s; flex-shrink: 0;
        }
        .adr-action-btn.expand { background: #e8f4fc; color: var(--sky-dark); }
        .adr-action-btn.expand:hover { background: var(--sky-dark); color: #fff; }
        .adr-action-btn.view { background: #f0f7ff; color: var(--sky-dark); }
        .adr-action-btn.view:hover { background: var(--sky-dark); color: #fff; }
        .adr-action-btn.edit { background: #f0fdf4; color: #16a34a; }
        .adr-action-btn.edit:hover { background: #16a34a; color: #fff; }
        .adr-action-btn.delete { background: #fee2e2; color: #dc2626; }
        .adr-action-btn.delete:hover { background: #dc2626; color: #fff; }
        .adr-action-btn.toggle { background: #fef9c3; color: #ca8a04; }
        .adr-action-btn.toggle:hover { background: #ca8a04; color: #fff; }

        /* Status dropdown */
        .adr-dropdown-wrap { position: relative; }
        .adr-dropdown {
          position: absolute; right: 0; top: calc(100% + 6px);
          background: #fff; border: 1px solid var(--border);
          border-radius: 10px; box-shadow: 0 8px 24px rgba(10,37,64,0.12);
          min-width: 150px; z-index: 200; overflow: hidden;
        }
        .adr-dropdown-item {
          padding: 0.6rem 1rem; font-size: 0.82rem; font-weight: 500;
          color: var(--text); cursor: pointer; display: flex; align-items: center;
          gap: 0.6rem; transition: background 0.15s; border: none; background: none;
          width: 100%; text-align: left;
        }
        .adr-dropdown-item:hover { background: #f8fafd; }
        .adr-dropdown-item i { width: 12px; font-size: 0.7rem; }

        /* Expanded detail */
        .adr-row-detail {
          padding: 0 1.75rem 1rem; background: #f8fafd; border-top: 1px solid var(--border);
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .adr-detail-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; padding-top: 0.85rem; }
        .adr-detail-item label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); display: block; margin-bottom: 0.2rem; }
        .adr-detail-item span { font-size: 0.845rem; color: var(--navy); font-weight: 500; }

        /* Empty state */
        .adr-empty { text-align: center; padding: 4rem 1rem; }
        .adr-empty i { font-size: 2.5rem; color: var(--border); display: block; margin-bottom: 0.85rem; }
        .adr-empty p { font-size: 0.875rem; color: var(--muted); margin: 0; }

        /* ═══════════════════════════════════════════
           ADD DOCTOR MODAL
        ═══════════════════════════════════════════ */
        .adr-modal-overlay {
          position: fixed; inset: 0; background: rgba(10,37,64,0.55);
          display: flex; align-items: center; justify-content: center;
          z-index: 1000; padding: 1rem; backdrop-filter: blur(2px);
          animation: fadeIn 0.2s ease;
          overflow-y: auto;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .adr-modal {
          background: #fff; border-radius: 20px; width: 100%; max-width: 680px;
          box-shadow: 0 24px 64px rgba(10,37,64,0.2);
          animation: slideUp 0.25s ease;
          margin: auto;
        }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }

        .adr-modal-header {
          padding: 1.5rem 1.75rem; border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
        }
        .adr-modal-header-add {
          background: linear-gradient(135deg, #0a2540 0%, #1a4a7a 100%);
          border-radius: 20px 20px 0 0; padding: 1.5rem 1.75rem;
          display: flex; align-items: center; justify-content: space-between;
        }
        .adr-modal-header-add-icon {
          width: 42px; height: 42px; border-radius: 11px;
          background: rgba(79,195,247,0.15); border: 1px solid rgba(79,195,247,0.3);
          display: flex; align-items: center; justify-content: center;
          color: var(--sky); font-size: 1rem; margin-right: 0.85rem; flex-shrink: 0;
        }
        .adr-modal-header-text h3 { font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-weight: 700; color: #fff; margin: 0 0 0.1rem; }
        .adr-modal-header-text p { font-size: 0.78rem; color: rgba(255,255,255,0.55); margin: 0; }
        .adr-modal-close {
          width: 34px; height: 34px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.7); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; transition: all 0.2s; flex-shrink: 0;
        }
        .adr-modal-close:hover { background: rgba(220,38,38,0.3); color: #fff; border-color: rgba(220,38,38,0.4); }

        .adr-modal-section { padding: 1.1rem 1.75rem 0; }
        .adr-modal-section-title {
          font-size: 0.7rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.1em; color: var(--sky-dark);
          display: flex; align-items: center; gap: 0.5rem;
          margin-bottom: 0.85rem;
        }
        .adr-modal-section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }

        .adr-modal-body {
          padding: 0 1.75rem 0.5rem;
          display: grid; grid-template-columns: 1fr 1fr; gap: 1rem 1.25rem;
        }
        .adr-modal-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .adr-modal-field.full { grid-column: 1 / -1; }

        .adr-modal-field label {
          font-size: 0.72rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.06em; color: var(--muted); display: flex; align-items: center; gap: 0.3rem;
        }
        .adr-modal-field label .req { color: #ef4444; font-size: 0.8rem; }

        .adr-modal-input-wrap { position: relative; }
        .adr-modal-input-icon {
          position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%);
          color: #9eb3c2; font-size: 0.75rem; pointer-events: none;
        }
        .adr-modal-pw-toggle {
          position: absolute; right: 0.85rem; top: 50%; transform: translateY(-50%);
          background: none; border: none; color: #9eb3c2; cursor: pointer;
          font-size: 0.78rem; padding: 0; transition: color 0.2s;
        }
        .adr-modal-pw-toggle:hover { color: var(--text); }

        .adr-modal-input {
          height: 42px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem 0 2.4rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          box-sizing: border-box; width: 100%;
        }
        .adr-modal-input.pw-right { padding-right: 2.75rem; }
        .adr-modal-input:focus { border-color: var(--sky); background: #fff; box-shadow: 0 0 0 3px rgba(79,195,247,0.10); }
        .adr-modal-input.error { border-color: #ef4444; background: #fff9f9; }
        .adr-modal-input.error:focus { box-shadow: 0 0 0 3px rgba(239,68,68,0.10); }

        .adr-modal-select {
          height: 42px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; box-sizing: border-box; cursor: pointer; width: 100%;
        }
        .adr-modal-select:focus { border-color: var(--sky); }
        .adr-modal-select.error { border-color: #ef4444; }

        .adr-modal-textarea {
          border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0.65rem 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; resize: vertical; min-height: 72px;
          box-sizing: border-box; width: 100%; transition: border-color 0.2s;
        }
        .adr-modal-textarea:focus { border-color: var(--sky); background: #fff; }

        .adr-field-error { font-size: 0.72rem; color: #ef4444; display: flex; align-items: center; gap: 0.3rem; margin-top: 0.1rem; }
        .adr-field-error i { font-size: 0.65rem; }

        .adr-modal-footer {
          padding: 1.25rem 1.75rem; border-top: 1px solid var(--border);
          display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 0.75rem;
        }
        .adr-modal-cancel {
          height: 42px; padding: 0 1.25rem; background: transparent; color: var(--muted);
          font-size: 0.84rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: 1.5px solid var(--border); border-radius: 9px; cursor: pointer; transition: all 0.2s;
        }
        .adr-modal-cancel:hover { border-color: var(--navy); color: var(--navy); }
        .adr-modal-save {
          height: 42px; padding: 0 1.5rem;
          background: linear-gradient(135deg, #0a2540, #1a6fa8);
          color: #fff; font-size: 0.84rem; font-family: 'DM Sans', sans-serif; font-weight: 600;
          border: none; border-radius: 9px; cursor: pointer;
          display: flex; align-items: center; gap: 0.4rem;
          transition: opacity 0.2s, transform 0.15s; box-shadow: 0 3px 12px rgba(10,37,64,0.2);
        }
        .adr-modal-save:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
        .adr-modal-save:disabled { opacity: 0.6; cursor: not-allowed; }
        .adr-modal-spinner {
          width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Edit modal */
        .adr-modal-title { font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-weight: 700; color: var(--navy); margin: 0; }
        .adr-modal-close-e {
          width: 34px; height: 34px; border-radius: 8px; border: 1.5px solid var(--border);
          background: transparent; color: var(--muted); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; transition: all 0.2s;
        }
        .adr-modal-close-e:hover { background: #fee2e2; color: #dc2626; border-color: #fecaca; }
        .adr-modal-body-edit { padding: 1.5rem 1.75rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; }
        .adr-modal-field-e { display: flex; flex-direction: column; gap: 0.4rem; }
        .adr-modal-field-e.full { grid-column: 1 / -1; }
        .adr-modal-field-e label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); }
        .adr-modal-input-e {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; box-sizing: border-box;
        }
        .adr-modal-input-e:focus { border-color: var(--sky); background: #fff; }
        .adr-modal-input-e[readOnly] { color: var(--muted); cursor: default; }
        .adr-modal-input-e[readOnly]:focus { border-color: var(--border); background: #f8fafd; }
        .adr-modal-textarea-e {
          border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0.65rem 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--muted); background: #f8fafd;
          outline: none; resize: none; min-height: 72px; box-sizing: border-box; width: 100%;
        }
        .adr-modal-select-e {
          height: 40px; border: 1.5px solid var(--border); border-radius: 9px;
          padding: 0 0.9rem; font-size: 0.845rem;
          font-family: 'DM Sans', sans-serif; color: var(--navy); background: #f8fafd;
          outline: none; transition: border-color 0.2s; box-sizing: border-box; cursor: pointer; width: 100%;
        }
        .adr-modal-select-e:focus { border-color: var(--sky); }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .adr-row-main { grid-template-columns: 2fr 1.2fr 1fr 1fr auto; }
          .adr-row-main > .adr-contact-wrap { display: none; }
          .adr-filter-body { grid-template-columns: 1fr 1fr auto; }
          .adr-detail-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .adr-stats { grid-template-columns: repeat(2, 1fr); }
          .adr-filter-body { grid-template-columns: 1fr; }
          .adr-row-main { grid-template-columns: 2fr 1fr 1fr auto; }
          .adr-row-main > .adr-joined { display: none; }
          .adr-modal-body { grid-template-columns: 1fr; }
          .adr-modal-body-edit { grid-template-columns: 1fr; }
          .adr-modal-field.full { grid-column: 1; }
          .adr-modal-field-e.full { grid-column: 1; }
        }
        @media (max-width: 480px) {
          .adr-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="adr">
        {/* ── Hero ── */}
        <div className="adr-hero">
          <div className="adr-hero-inner">
            <div>
              <div className="adr-hero-greeting">Admin Portal</div>
              <h1 className="adr-hero-title">Manage Doctors</h1>
              <p className="adr-hero-sub">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="adr-breadcrumb">
              <Link to="/">Home</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/admin/dashboard">Admin Dashboard</Link>
              <span className="sep">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="active">Doctors</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="adr-body">
          <div className="adr-inner">
            {/* ── Stats ── */}
            <div className="adr-stats">
              {statCards.map((s, i) => (
                <div key={i} className="adr-stat-card">
                  <div
                    className="adr-stat-icon"
                    style={{ background: s.color + "22", color: s.color }}
                  >
                    <i className={s.icon}></i>
                  </div>
                  <div>
                    <div className="adr-stat-num">{s.value}</div>
                    <div className="adr-stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Filters ── */}
            <div className="adr-filter-panel">
              <div className="adr-filter-header">
                <i className="fas fa-sliders-h"></i>
                <h4 className="adr-filter-title">Filters</h4>
              </div>
              <div className="adr-filter-body">
                <div className="adr-field">
                  <label>Status</label>
                  <select
                    className="adr-select"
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
                <div className="adr-field">
                  <label>Specialist</label>
                  <select
                    className="adr-select"
                    value={filters.specialist}
                    onChange={(e) =>
                      handleFilterChange("specialist", e.target.value)
                    }
                  >
                    <option value="">All Specialists</option>
                    {SPECIALIZATIONS.map((s) => (
                      <option key={s.label} value={s.label}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="adr-field">
                  <label>Search</label>
                  <div className="adr-input-wrap">
                    <i className="fas fa-search"></i>
                    <input
                      type="text"
                      className="adr-input"
                      placeholder="Name or email…"
                      value={filters.search}
                      onChange={(e) =>
                        handleFilterChange("search", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <button className="adr-clear-btn" onClick={clearFilters}>
                    <i className="fas fa-times"></i> Clear
                  </button>
                </div>
              </div>
            </div>

            {/* ── Doctors panel ── */}
            <div className="adr-panel">
              <div className="adr-panel-header">
                <div>
                  <h3 className="adr-panel-title">All Doctors</h3>
                  <p className="adr-panel-count">
                    Showing <strong>{filteredDoctors.length}</strong> of{" "}
                    {doctors.length} total
                  </p>
                </div>
                <div className="adr-panel-header-right">
                  <span className="adr-count-pill">
                    {filteredDoctors.length} results
                  </span>
                  <button className="adr-add-btn" onClick={openAddModal}>
                    <i className="fas fa-user-plus"></i> Add Doctor
                  </button>
                </div>
              </div>

              {filteredDoctors.length === 0 ? (
                <div className="adr-empty">
                  <i className="fas fa-user-md"></i>
                  <p>No doctors found matching your criteria.</p>
                </div>
              ) : (
                filteredDoctors.map((doctor, i) => {
                  const statusBadge = getStatusBadge(doctor.status);
                  const isExpanded = expandedRow === i;
                  const initial = (doctor.fullName?.[0] || "D").toUpperCase();

                  return (
                    <div key={doctor._id || i} className="adr-row">
                      <div
                        className="adr-row-main"
                        onClick={() => setExpandedRow(isExpanded ? null : i)}
                      >
                        {/* Doctor info */}
                        <div className="adr-doc-info">
                          <div className="adr-avatar">{initial}</div>
                          <div>
                            <p className="adr-doc-name">
                              Dr. {doctor.fullName}
                            </p>
                            <p className="adr-doc-email">{doctor.email}</p>
                          </div>
                        </div>
                        {/* Contact */}
                        <div className="adr-contact-wrap">
                          <p className="adr-contact-line">
                            <i className="fas fa-phone"></i>
                            {doctor.number || "N/A"}
                          </p>
                          <p className="adr-contact-line">
                            <i className="fas fa-map-marker-alt"></i>
                            {doctor.address
                              ? doctor.address.substring(0, 22) +
                                (doctor.address.length > 22 ? "…" : "")
                              : "N/A"}
                          </p>
                        </div>
                        {/* Specialist */}
                        <div>
                          <span className="adr-spec-pill">
                            <i
                              className="fas fa-stethoscope"
                              style={{ fontSize: "0.62rem" }}
                            ></i>
                            {doctor.specialist || "General"}
                          </span>
                        </div>
                        {/* Status */}
                        <div>
                          <span
                            className="adr-status-pill"
                            style={{
                              background: statusBadge.bg,
                              color: statusBadge.color,
                            }}
                          >
                            <i className={statusBadge.icon}></i>{" "}
                            {doctor.status || "pending"}
                          </span>
                        </div>
                        {/* Joined */}
                        <div className="adr-joined">
                          {new Date(doctor.createdAt).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short", year: "numeric" },
                          )}
                        </div>
                        {/* Actions */}
                        <div
                          className="adr-row-actions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            className="adr-action-btn expand"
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
                            className="adr-action-btn view"
                            title="View Details"
                            onClick={() => {
                              const sb = getStatusBadge(doctor.status);
                              Swal.fire({
                                title: `Dr. ${doctor.fullName}`,
                                html: `<div class="text-start" style="font-family:'DM Sans',sans-serif">
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">Email:</strong> ${doctor.email}</p>
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">Phone:</strong> ${doctor.number || "N/A"}</p>
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">Address:</strong> ${doctor.address || "N/A"}</p>
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">Specialist:</strong> ${doctor.specialist || "General"}</p>
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">Position:</strong> ${doctor.position || "N/A"}</p>
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">License:</strong> ${doctor.licenseNumber || "N/A"}</p>
                                <p style="margin:0 0 8px"><strong style="color:#0a2540">Status:</strong> <span style="background:${sb.bg};color:${sb.color};padding:2px 10px;border-radius:100px;font-size:0.78rem;font-weight:700">${doctor.status || "pending"}</span></p>
                                <p style="margin:0"><strong style="color:#0a2540">Joined:</strong> ${new Date(doctor.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                              </div>`,
                                width: "520px",
                                showCloseButton: true,
                                showConfirmButton: false,
                              });
                            }}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button
                            className="adr-action-btn edit"
                            title="Edit Doctor"
                            onClick={() => handleEditDoctor(doctor)}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <div className="adr-dropdown-wrap">
                            <button
                              className="adr-action-btn toggle"
                              title="Change Status"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenDropdown(openDropdown === i ? null : i);
                              }}
                            >
                              <i className="fas fa-toggle-on"></i>
                            </button>
                            {openDropdown === i && (
                              <div className="adr-dropdown">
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
                                    className="adr-dropdown-item"
                                    onClick={() => {
                                      handleStatusChange(
                                        doctor._id,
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
                            className="adr-action-btn delete"
                            title="Delete Doctor"
                            onClick={() => confirmDelete(doctor._id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="adr-row-detail">
                          <div className="adr-detail-grid">
                            <div className="adr-detail-item">
                              <label>Phone</label>
                              <span>{doctor.number || "N/A"}</span>
                            </div>
                            <div className="adr-detail-item">
                              <label>Specialist</label>
                              <span>{doctor.specialist || "General"}</span>
                            </div>
                            <div className="adr-detail-item">
                              <label>Position</label>
                              <span>{doctor.position || "N/A"}</span>
                            </div>
                            <div className="adr-detail-item">
                              <label>License No.</label>
                              <span>{doctor.licenseNumber || "N/A"}</span>
                            </div>
                            <div className="adr-detail-item">
                              <label>Joined</label>
                              <span>
                                {new Date(doctor.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  },
                                )}
                              </span>
                            </div>
                            <div className="adr-detail-item">
                              <label>Status</label>
                              <span>{doctor.status || "pending"}</span>
                            </div>
                            <div
                              className="adr-detail-item"
                              style={{ gridColumn: "1 / -1" }}
                            >
                              <label>Address</label>
                              <span>
                                {doctor.address || "No address provided."}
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

      {/* ════════════════════════════════════════
          ADD DOCTOR MODAL
      ════════════════════════════════════════ */}
      {showAddModal && (
        <div
          className="adr-modal-overlay"
          onClick={() => setShowAddModal(false)}
        >
          <div className="adr-modal" onClick={(e) => e.stopPropagation()}>
            {/* Gradient header */}
            <div className="adr-modal-header-add">
              <div style={{ display: "flex", alignItems: "center" }}>
                <div className="adr-modal-header-add-icon">
                  <i className="fas fa-user-md"></i>
                </div>
                <div className="adr-modal-header-text">
                  <h3>Add New Doctor</h3>
                  <p>Fill in the details to register a doctor account</p>
                </div>
              </div>
              <button
                className="adr-modal-close"
                onClick={() => setShowAddModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <form onSubmit={handleAddDoctor}>
              {/* ── Personal Info ── */}
              <div className="adr-modal-section">
                <div className="adr-modal-section-title">
                  <i
                    className="fas fa-user"
                    style={{ color: "var(--sky-dark)", fontSize: "0.65rem" }}
                  ></i>
                  Personal Information
                </div>
              </div>

              <div className="adr-modal-body">
                {/* Full Name */}
                <div className="adr-modal-field full">
                  <label>
                    Full Name <span className="req">*</span>
                  </label>
                  <div className="adr-modal-input-wrap">
                    <i className="fas fa-user adr-modal-input-icon"></i>
                    <input
                      type="text"
                      name="fullName"
                      className={`adr-modal-input ${addErrors.fullName ? "error" : ""}`}
                      placeholder="e.g. Dr. Arjun Sharma"
                      value={newDoctor.fullName}
                      onChange={handleAddFieldChange}
                    />
                  </div>
                  {addErrors.fullName && (
                    <span className="adr-field-error">
                      <i className="fas fa-exclamation-circle"></i>
                      {addErrors.fullName}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="adr-modal-field">
                  <label>
                    Email Address <span className="req">*</span>
                  </label>
                  <div className="adr-modal-input-wrap">
                    <i className="far fa-envelope adr-modal-input-icon"></i>
                    <input
                      type="email"
                      name="email"
                      className={`adr-modal-input ${addErrors.email ? "error" : ""}`}
                      placeholder="doctor@medicare.com"
                      value={newDoctor.email}
                      onChange={handleAddFieldChange}
                    />
                  </div>
                  {addErrors.email && (
                    <span className="adr-field-error">
                      <i className="fas fa-exclamation-circle"></i>
                      {addErrors.email}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div className="adr-modal-field">
                  <label>Phone Number</label>
                  <div className="adr-modal-input-wrap">
                    <i className="fas fa-phone adr-modal-input-icon"></i>
                    <input
                      type="text"
                      name="number"
                      className="adr-modal-input"
                      placeholder="+91 98765 43210"
                      value={newDoctor.number}
                      onChange={handleAddFieldChange}
                    />
                  </div>
                </div>

                {/* Gender */}
                <div className="adr-modal-field">
                  <label>Gender</label>
                  <select
                    name="gender"
                    className="adr-modal-select"
                    value={newDoctor.gender}
                    onChange={handleAddFieldChange}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Status */}
                <div className="adr-modal-field">
                  <label>Status</label>
                  <select
                    name="status"
                    className="adr-modal-select"
                    value={newDoctor.status}
                    onChange={handleAddFieldChange}
                  >
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </div>

                {/* Address */}
                <div className="adr-modal-field full">
                  <label>Address</label>
                  <textarea
                    name="address"
                    className="adr-modal-textarea"
                    rows={2}
                    placeholder="Clinic or hospital address…"
                    value={newDoctor.address}
                    onChange={handleAddFieldChange}
                  />
                </div>
              </div>

              {/* ── Professional Info ── */}
              <div
                className="adr-modal-section"
                style={{ marginTop: "0.5rem" }}
              >
                <div className="adr-modal-section-title">
                  <i
                    className="fas fa-stethoscope"
                    style={{ color: "var(--sky-dark)", fontSize: "0.65rem" }}
                  ></i>
                  Professional Details
                </div>
              </div>

              <div className="adr-modal-body">
                {/* Specialist */}
                <div className="adr-modal-field">
                  <label>
                    Specialist / Department <span className="req">*</span>
                  </label>
                  <select
                    name="specialist"
                    className={`adr-modal-select ${addErrors.specialist ? "error" : ""}`}
                    value={newDoctor.specialist}
                    onChange={handleAddFieldChange}
                  >
                    <option value="">Select specialization…</option>
                    {SPECIALIZATIONS.map((s) => (
                      <option key={s.label} value={s.label}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  {addErrors.specialist && (
                    <span className="adr-field-error">
                      <i className="fas fa-exclamation-circle"></i>
                      {addErrors.specialist}
                    </span>
                  )}
                </div>

                {/* Position */}
                <div className="adr-modal-field">
                  <label>Position / Title</label>
                  <div className="adr-modal-input-wrap">
                    <i className="fas fa-id-badge adr-modal-input-icon"></i>
                    <input
                      type="text"
                      name="position"
                      className="adr-modal-input"
                      placeholder="e.g. Senior Dentist"
                      value={newDoctor.position}
                      onChange={handleAddFieldChange}
                    />
                  </div>
                </div>

                {/* License Number */}
                <div className="adr-modal-field full">
                  <label>License / Registration Number</label>
                  <div className="adr-modal-input-wrap">
                    <i className="fas fa-certificate adr-modal-input-icon"></i>
                    <input
                      type="text"
                      name="licenseNumber"
                      className="adr-modal-input"
                      placeholder="e.g. MCI-2024-XXXXX"
                      value={newDoctor.licenseNumber}
                      onChange={handleAddFieldChange}
                    />
                  </div>
                </div>
              </div>

              {/* ── Account Credentials ── */}
              <div
                className="adr-modal-section"
                style={{ marginTop: "0.5rem" }}
              >
                <div className="adr-modal-section-title">
                  <i
                    className="fas fa-lock"
                    style={{ color: "var(--sky-dark)", fontSize: "0.65rem" }}
                  ></i>
                  Account Credentials
                </div>
              </div>

              <div
                className="adr-modal-body"
                style={{ paddingBottom: "0.25rem" }}
              >
                {/* Password */}
                <div className="adr-modal-field">
                  <label>
                    Password <span className="req">*</span>
                  </label>
                  <div className="adr-modal-input-wrap">
                    <i className="fas fa-lock adr-modal-input-icon"></i>
                    <input
                      type={showAddPassword ? "text" : "password"}
                      name="password"
                      className={`adr-modal-input pw-right ${addErrors.password ? "error" : ""}`}
                      placeholder="Min. 8 characters"
                      value={newDoctor.password}
                      onChange={handleAddFieldChange}
                    />
                    <button
                      type="button"
                      className="adr-modal-pw-toggle"
                      onClick={() => setShowAddPassword(!showAddPassword)}
                      tabIndex={-1}
                    >
                      <i
                        className={`fas fa-${showAddPassword ? "eye-slash" : "eye"}`}
                      ></i>
                    </button>
                  </div>
                  {addErrors.password && (
                    <span className="adr-field-error">
                      <i className="fas fa-exclamation-circle"></i>
                      {addErrors.password}
                    </span>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="adr-modal-field">
                  <label>
                    Confirm Password <span className="req">*</span>
                  </label>
                  <div className="adr-modal-input-wrap">
                    <i className="fas fa-lock adr-modal-input-icon"></i>
                    <input
                      type={showAddConfirm ? "text" : "password"}
                      name="confirmPassword"
                      className={`adr-modal-input pw-right ${addErrors.confirmPassword ? "error" : ""}`}
                      placeholder="Repeat password"
                      value={newDoctor.confirmPassword}
                      onChange={handleAddFieldChange}
                    />
                    <button
                      type="button"
                      className="adr-modal-pw-toggle"
                      onClick={() => setShowAddConfirm(!showAddConfirm)}
                      tabIndex={-1}
                    >
                      <i
                        className={`fas fa-${showAddConfirm ? "eye-slash" : "eye"}`}
                      ></i>
                    </button>
                  </div>
                  {addErrors.confirmPassword && (
                    <span className="adr-field-error">
                      <i className="fas fa-exclamation-circle"></i>
                      {addErrors.confirmPassword}
                    </span>
                  )}
                </div>
              </div>

              <div className="adr-modal-footer">
                <button
                  type="button"
                  className="adr-modal-cancel"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="adr-modal-save"
                  disabled={addLoading}
                >
                  {addLoading ? (
                    <>
                      <div className="adr-modal-spinner"></div> Adding…
                    </>
                  ) : (
                    <>
                      <i className="fas fa-user-plus"></i> Add Doctor
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Edit Modal ── */}
      {showEditModal && editingDoctor && (
        <div
          className="adr-modal-overlay"
          onClick={() => setShowEditModal(false)}
        >
          <div className="adr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adr-modal-header">
              <h3 className="adr-modal-title">Edit Doctor</h3>
              <button
                className="adr-modal-close-e"
                onClick={() => setShowEditModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="adr-modal-body-edit">
              <div className="adr-modal-field-e full">
                <label>Full Name</label>
                <input
                  type="text"
                  className="adr-modal-input-e"
                  value={editingDoctor.fullName}
                  readOnly
                />
              </div>
              <div className="adr-modal-field-e">
                <label>Email</label>
                <input
                  type="email"
                  className="adr-modal-input-e"
                  value={editingDoctor.email}
                  readOnly
                />
              </div>
              <div className="adr-modal-field-e">
                <label>Phone</label>
                <input
                  type="text"
                  className="adr-modal-input-e"
                  value={editingDoctor.number || ""}
                  readOnly
                />
              </div>
              <div className="adr-modal-field-e">
                <label>Specialist</label>
                <input
                  type="text"
                  className="adr-modal-input-e"
                  value={editingDoctor.specialist}
                  readOnly
                />
              </div>
              <div className="adr-modal-field-e">
                <label>Status</label>
                <select
                  className="adr-modal-select-e"
                  value={editingDoctor.status}
                  onChange={(e) =>
                    setEditingDoctor({
                      ...editingDoctor,
                      status: e.target.value,
                    })
                  }
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </div>
              <div className="adr-modal-field-e full">
                <label>Address</label>
                <textarea
                  className="adr-modal-textarea-e"
                  value={editingDoctor.address || ""}
                  readOnly
                />
              </div>
            </div>
            <div className="adr-modal-footer">
              <button
                className="adr-modal-cancel"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button className="adr-modal-save" onClick={handleSaveEdit}>
                <i className="fas fa-save"></i> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminDoctors;
