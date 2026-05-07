import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import {
  registerUser,
  loginUser,
  getDoctors,
  getAllUsers,
  getPatients,
  updateUserStatus,
  updateUserProfile,
  deleteUser,
  forgotPassword,
  resetPassword,
  addDoctor,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.get("/doctors", getDoctors);

// Any logged-in user can update their own name and phone number
router.put("/:id/profile", protect, updateUserProfile);

router.post("/doctors", protect, admin, addDoctor);
router.get("/", protect, admin, getAllUsers);
router.get("/patients", protect, admin, getPatients);
router.put("/:id/status", protect, admin, updateUserStatus);
router.delete("/:id", protect, admin, deleteUser);

export default router;
