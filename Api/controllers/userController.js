import asyncHandler from "express-async-handler";
import crypto from "crypto";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// ─── Auth ──────────────────────────────────────────────────────────────────────

export const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, password, gender, address, number } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }
  const user = await User.create({
    fullName,
    email,
    password,
    gender,
    address,
    number,
  });
  if (user) {
    res.status(201).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      admin: user.admin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      admin: user.admin,
      gender: user.gender,
      number: user.number,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// ─── Users ────────────────────────────────────────────────────────────────────

export const getDoctors = asyncHandler(async (req, res) => {
  const { specialist } = req.query;
  let query = { admin: "1" };
  if (specialist) query.specialist = specialist;
  const doctors = await User.find(query).select("-password");
  res.json(doctors);
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select("-password");
  res.json(users);
});

export const getPatients = asyncHandler(async (req, res) => {
  const patients = await User.find({ admin: "0" }).select("-password");
  res.json(patients);
});

export const updateUserStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  user.status = status;
  const updatedUser = await user.save();
  res.json({
    _id: updatedUser._id,
    fullName: updatedUser.fullName,
    email: updatedUser.email,
    status: updatedUser.status,
  });
});

// ─── Update Profile (self-service) ────────────────────────────────────────────
export const updateUserProfile = asyncHandler(async (req, res) => {
  const { fullName, number } = req.body;

  if (req.user._id.toString() !== req.params.id) {
    res.status(403);
    throw new Error("Not authorised to update this profile.");
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  if (fullName !== undefined) {
    if (!fullName.trim()) {
      res.status(400);
      throw new Error("Name cannot be empty.");
    }
    user.fullName = fullName.trim();
  }

  if (number !== undefined) {
    user.number = number.trim();
  }

  const updatedUser = await user.save();

  res.json({
    _id: updatedUser._id,
    fullName: updatedUser.fullName,
    email: updatedUser.email,
    gender: updatedUser.gender,
    number: updatedUser.number,
    address: updatedUser.address,
    admin: updatedUser.admin,
    status: updatedUser.status,
    specialist: updatedUser.specialist,
    position: updatedUser.position,
    licenseNumber: updatedUser.licenseNumber,
    image: updatedUser.image,
  });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
});

// ─── Add Doctor (admin only) ───────────────────────────────────────────────────
// POST /api/users/doctors
// Body: { fullName, email, password, gender, address, number,
//         specialist, position, licenseNumber, status }
export const addDoctor = asyncHandler(async (req, res) => {
  const {
    fullName,
    email,
    password,
    gender,
    address,
    number,
    specialist,
    position,
    licenseNumber,
    status,
  } = req.body;

  if (!fullName || !email || !password) {
    res.status(400);
    throw new Error("Full name, email and password are required.");
  }

  if (password.length < 8) {
    res.status(400);
    throw new Error("Password must be at least 8 characters.");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("A user with that email already exists.");
  }

  const doctor = await User.create({
    fullName,
    email,
    password, // hashed by pre-save hook in userModel
    gender,
    address,
    number,
    specialist,
    position,
    licenseNumber,
    status: status || "Available",
    admin: "1", // always a doctor
  });

  res.status(201).json({
    _id: doctor._id,
    fullName: doctor.fullName,
    email: doctor.email,
    gender: doctor.gender,
    number: doctor.number,
    address: doctor.address,
    specialist: doctor.specialist,
    position: doctor.position,
    licenseNumber: doctor.licenseNumber,
    status: doctor.status,
    admin: doctor.admin,
    createdAt: doctor.createdAt,
  });
});

// ─── Forgot Password ───────────────────────────────────────────────────────────

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res
      .status(200)
      .json({ message: "If that email exists, a reset link has been sent." });
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
  await user.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${rawToken}`;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    tls: { rejectUnauthorized: false },
  });

  await transporter.sendMail({
    from: `"MediCare" <${process.env.SMTP_USER}>`,
    to: user.email,
    subject: "Reset your MediCare password",
    html: `
      <div style="font-family:'DM Sans',Arial,sans-serif;max-width:520px;margin:0 auto;background:#f5f8fc;border-radius:16px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#0a2540,#1a6fa8);padding:2rem;text-align:center;">
          <h1 style="color:#fff;font-size:1.6rem;margin:0;">MediCare</h1>
          <p style="color:rgba(255,255,255,0.7);font-size:0.85rem;margin:0.5rem 0 0;">Advanced Dentistry</p>
        </div>
        <div style="background:#fff;padding:2rem 2rem 1.5rem;">
          <h2 style="color:#0a2540;font-size:1.3rem;margin:0 0 0.75rem;">Reset your password</h2>
          <p style="color:#3d5166;font-size:0.9rem;line-height:1.6;">
            Hi ${user.fullName},<br><br>
            We received a request to reset your password. Click below to choose a new one.
            This link expires in <strong>15 minutes</strong>.
          </p>
          <div style="text-align:center;margin:1.75rem 0;">
            <a href="${resetUrl}" style="background:linear-gradient(135deg,#0a2540,#1a6fa8);color:#fff;text-decoration:none;padding:0.85rem 2rem;border-radius:10px;font-weight:600;font-size:0.95rem;display:inline-block;">
              Reset my password
            </a>
          </div>
          <p style="color:#9eb3c2;font-size:0.78rem;line-height:1.5;">
            If you didn't request a reset, ignore this email — your password won't change.<br><br>
            This link expires in 15 minutes and can only be used once.
          </p>
          <hr style="border:none;border-top:1px solid #e8eef4;margin:1.25rem 0;">
          <p style="color:#b0c2cf;font-size:0.72rem;text-align:center;margin:0;">© ${new Date().getFullYear()} MediCare. All rights reserved.</p>
        </div>
      </div>
    `,
  });

  res
    .status(200)
    .json({ message: "If that email exists, a reset link has been sent." });
});

// ─── Reset Password ────────────────────────────────────────────────────────────

export const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!password || password.length < 8) {
    res.status(400);
    throw new Error("Password must be at least 8 characters.");
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error(
      "Reset link is invalid or has expired. Please request a new one.",
    );
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.status(200).json({ message: "Password updated successfully." });
});
