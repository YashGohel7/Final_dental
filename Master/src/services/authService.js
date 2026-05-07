import axios from "axios";

const API_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api/users"
    : "/api/users";

// Register user
export const registerUser = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  if (response.data) {
    localStorage.setItem("userToken", response.data.token);
    localStorage.setItem("userInfo", JSON.stringify(response.data));
  }
  return response.data;
};

// Login user
export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  if (response.data) {
    localStorage.setItem("userToken", response.data.token);
    localStorage.setItem("userInfo", JSON.stringify(response.data));
    // Trigger navbar update
    window.dispatchEvent(new Event("authChange"));
  }
  return response.data;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("userToken");
  localStorage.removeItem("userInfo");
};

// Get user from token
export const getUserInfo = () => {
  const userInfo = localStorage.getItem("userInfo");
  return userInfo ? JSON.parse(userInfo) : null;
};

// Get token
export const getToken = () => {
  return localStorage.getItem("userToken");
};

// Request password reset — sends email with reset link
export const forgotPassword = async (email) => {
  const response = await axios.post(`${API_URL}/forgot-password`, { email });
  return response.data;
};

// Reset password using token from email link
export const resetPassword = async (token, password) => {
  const response = await axios.post(`${API_URL}/reset-password/${token}`, {
    password,
  });
  return response.data;
};
