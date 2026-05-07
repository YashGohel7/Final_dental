import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import "./Assets/css/bootstrap.min.css";
import "./Assets/css/style.css";

import Footer from "./Layouts/Footer";
import Navbar from "./Layouts/Navbar";

import Index from "./Components/Index";
import About from "./Components/About";
import Contact from "./Components/Contact.js";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Appointment from "./Components/Appointment";
import ResentAppointment from "./Components/ResentAppointment";
import Team from "./Components/Team";
import Service from "./Components/Service";
import TopBar from "./Layouts/TopBar";
import Profile from "./Components/Profile";
import AdminDashboard from "./Components/AdminDashboard";
import DoctorDashboard from "./Components/DoctorDashboard";
import AdminAppointments from "./Components/AdminAppointments";
import AdminDoctors from "./Components/AdminDoctors";
import AdminPatients from "./Components/AdminPatients";
import DoctorPatients from "./Components/DoctorPatients";
import DoctorSchedule from "./Components/DoctorSchedule";
import Dashboard from "./Components/Dashboard";
import ProtectedRoute from "./Components/ProtectedRoute";
import ForgotPassword from "./Components/ForgotPassword";
import ResetPassword from "./Components/ResetPassword";
import ScrollToTop from "./Components/ScrollToTop.jsx";
import AdminContacts from "./Components/AdminContacts.jsx";
import DoctorLogin from "./Components/DoctorLogin.jsx";
import AdminLogin from "./Components/AdminLogin.jsx";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <TopBar />
        <Navbar />
        <Routes>
          <Route path="/" exact element={<Index />} />
          <Route path="/about" exact element={<About />} />
          <Route path="/contact" exact element={<Contact />} />
          <Route path="/login" exact element={<Login />} />
          <Route path="/doctor/login" exact element={<DoctorLogin />} />
          <Route path="/admin/login" exact element={<AdminLogin />} />
          <Route path="/register" exact element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route
            path="/appointment"
            exact
            element={
              <ProtectedRoute allowedRoles={["0"]}>
                <Appointment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            exact
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resentappointment"
            exact
            element={
              <ProtectedRoute>
                <ResentAppointment />
              </ProtectedRoute>
            }
          />
          <Route path="/team" exact element={<Team />} />
          <Route path="/service" exact element={<Service />} />
          <Route path="/dashboard" exact element={<Dashboard />} />
          <Route
            path="/admin/dashboard"
            exact
            element={
              <ProtectedRoute requiredRole="2">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/dashboard"
            exact
            element={
              <ProtectedRoute requiredRole="1">
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/appointments"
            exact
            element={
              <ProtectedRoute requiredRole="2">
                <AdminAppointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/doctors"
            exact
            element={
              <ProtectedRoute requiredRole="2">
                <AdminDoctors />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/patients"
            exact
            element={
              <ProtectedRoute requiredRole="2">
                <AdminPatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/contacts"
            exact
            element={
              <ProtectedRoute requiredRole="2">
                <AdminContacts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/patients"
            exact
            element={
              <ProtectedRoute requiredRole="1">
                <DoctorPatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/schedule"
            exact
            element={
              <ProtectedRoute requiredRole="1">
                <DoctorSchedule />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
