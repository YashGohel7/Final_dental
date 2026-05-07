import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:5000/api/contact'
  : '/api/contact';

// Send contact message
export const sendContactMessage = async (contactData) => {
  const response = await axios.post(API_URL, contactData);
  return response.data;
};

// Get all contact messages (admin only)
export const getAllContacts = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL, config);
  return response.data;
};

// Update contact status (admin only)
export const updateContact = async (id, status, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.put(`${API_URL}/${id}`, { status }, config);
  return response.data;
};