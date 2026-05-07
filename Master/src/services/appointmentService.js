import axios from "axios";
import { getToken } from "./authService";

const API_URL =
  process.env.NODE_ENV === "development" ? "http://localhost:5000/api" : "/api";

// Create appointment
export const createAppointment = async (appointmentData) => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
  const response = await axios.post(
    `${API_URL}/appointments`,
    appointmentData,
    config,
  );
  return response.data;
};

// Get user appointments
export const getUserAppointments = async () => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(
    `${API_URL}/appointments/my-appointments`,
    config,
  );
  return response.data;
};

// Get all appointments (admin)
export const getAllAppointments = async () => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(`${API_URL}/appointments`, config);
  return response.data;
};

// Get doctors by specialist
export const getDoctorsBySpecialist = async (specialist) => {
  const response = await axios.get(
    `${API_URL}/users/doctors?specialist=${encodeURIComponent(specialist)}`,
  );
  return response.data;
};

// Get doctor appointments
export const getDoctorAppointments = async () => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(
    `${API_URL}/appointments/doctor-appointments`,
    config,
  );
  return response.data;
};

export const verifyAppointmentPayment = async (paymentData) => {
  const token = getToken();

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };

  const response = await axios.post(
    `${API_URL}/appointments/verify-payment`,
    paymentData,
    config,
  );

  return response.data;
};

// Update appointment status
export const updateAppointmentStatus = async (appointmentId, status) => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
  const response = await axios.put(
    `${API_URL}/appointments/${appointmentId}/status`,
    { status },
    config,
  );
  return response.data;
};

// Delete appointment (admin only)
export const deleteAppointment = async (appointmentId) => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(
    `${API_URL}/appointments/${appointmentId}`,
    config,
  );
  return response.data;
};
