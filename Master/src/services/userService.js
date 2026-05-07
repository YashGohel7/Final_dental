import axios from "axios";
import { getToken } from "./authService";

const API_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api/users"
    : "/api/users";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const authHeaders = () => ({
  headers: { Authorization: `Bearer ${getToken()}` },
});

const authJsonHeaders = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
    "Content-Type": "application/json",
  },
});

// ─── Users ────────────────────────────────────────────────────────────────────

// Get all users (admin only)
export const getAllUsers = async () => {
  const response = await axios.get(API_URL, authHeaders());
  return response.data;
};

// Get all doctors
export const getAllDoctors = async () => {
  const response = await axios.get(`${API_URL}/doctors`, authHeaders());
  return response.data;
};

// Get all patients
export const getAllPatients = async () => {
  const response = await axios.get(`${API_URL}/patients`, authHeaders());
  return response.data;
};

// Update user status
export const updateUserStatus = async (userId, status) => {
  const response = await axios.put(
    `${API_URL}/${userId}/status`,
    { status },
    authJsonHeaders(),
  );
  return response.data;
};

// Delete user (admin only)
export const deleteUser = async (userId) => {
  const response = await axios.delete(`${API_URL}/${userId}`, authHeaders());
  return response.data;
};

// ─── Add Doctor (admin only) ─────────────────────────────────────────────────
// doctorData: { fullName, email, password, gender, address,
//               number, specialist, position, licenseNumber, status }
export const addDoctor = async (doctorData) => {
  const response = await axios.post(
    `${API_URL}/doctors`,
    doctorData,
    authJsonHeaders(),
  );
  return response.data;
};
