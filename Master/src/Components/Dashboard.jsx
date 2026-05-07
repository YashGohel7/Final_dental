import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const userRole = localStorage.getItem('admin');
    const isLoggedIn = !!localStorage.getItem('id');

    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    // Redirect based on role
    switch (userRole) {
      case '2': // Super Admin
        navigate('/admin/dashboard');
        break;
      case '1': // Doctor
        navigate('/doctor/dashboard');
        break;
      case '0': // Patient
        navigate('/resentappointment');
        break;
      default:
        navigate('/');
    }
  }, [navigate]);

  return (
    <div className="d-flex justify-content-center align-items-center" style={{height: '400px'}}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Redirecting...</span>
      </div>
    </div>
  );
};

export default Dashboard;
