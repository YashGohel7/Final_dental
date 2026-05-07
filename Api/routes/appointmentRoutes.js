import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import {
  createAppointment,
  getAppointments,
  getUserAppointments,
  getDoctorAppointments,
  updateAppointmentPayment,
  updateAppointmentStatus,
  deleteAppointment,
  verifyAppointmentPayment,
} from "../controllers/appointmentController.js";

const router = express.Router();

router
  .route("/")
  .post(protect, createAppointment)
  .get(protect, admin, getAppointments);

router.get("/my-appointments", protect, getUserAppointments);
router.get("/doctor-appointments", protect, getDoctorAppointments);
router.put("/:id/payment", protect, updateAppointmentPayment);
router.put("/:id/status", protect, updateAppointmentStatus);
router.delete("/:id", protect, admin, deleteAppointment);

// razorpay payment verification
router.post("/verify-payment", protect, verifyAppointmentPayment);

export default router;
