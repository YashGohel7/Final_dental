import asyncHandler from "express-async-handler";
import Appointment from "../models/appointmentModel.js";
import razorpay from "../config/razorpay.js";
import crypto from "crypto";

export const createAppointment = asyncHandler(async (req, res) => {
  const { name, date, time, email, doctorId, description, customerNumber } =
    req.body;

  const appointment = await Appointment.create({
    userId: req.user._id,
    name,
    date,
    time,
    email,
    doctorId,
    description,
    customerNumber,
  });

  let order;

  try {
    order = await razorpay.orders.create({
      amount: 20000,
      currency: "INR",
      receipt: appointment._id.toString(),
    });
  } catch (error) {
    console.error("RAZORPAY ORDER ERROR:", error);
    res.status(500);
    throw new Error("Failed to create Razorpay order");
  }

  res.status(201).json({ appointment, orderId: order.id });
});

export const verifyAppointmentPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    appointmentId,
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    res.status(400);
    throw new Error("Payment verification failed");
  }

  const appointment = await Appointment.findById(appointmentId);

  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  appointment.paymentStatus = "Success";
  appointment.razorpayPaymentId = razorpay_payment_id;

  await appointment.save();

  res.json({
    success: true,
    message: "Payment verified successfully",
  });
});

export const getAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({})
    .populate("userId", "fullName email")
    .populate("doctorId", "fullName specialist")
    .sort({ createdAt: -1 });
  res.json(appointments);
});

export const getUserAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({
    userId: req.user._id,
  })
    .populate("doctorId", "fullName specialist")
    .sort({ createdAt: -1 });
  res.json(appointments);
});

export const getDoctorAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({
    doctorId: req.user._id,
  }).populate("userId", "fullName email");
  res.json(appointments);
});

export const updateAppointmentPayment = asyncHandler(async (req, res) => {
  const { razorpayPaymentId, paymentStatus } = req.body;
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  appointment.razorpayPaymentId = razorpayPaymentId;
  appointment.paymentStatus = paymentStatus;

  const updatedAppointment = await appointment.save();
  res.json(updatedAppointment);
});

export const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  const userId = req.user._id.toString();
  const adminLevel = String(req.user.admin); // normalize: handles both number and string

  // Regular user: can only update their own appointments
  if (adminLevel === "0") {
    if (appointment.userId.toString() !== userId) {
      res.status(403);
      throw new Error("Not authorized to update this appointment");
    }
  }
  // Doctor: can only update appointments assigned to them
  else if (adminLevel === "1") {
    if (appointment.doctorId.toString() !== userId) {
      res.status(403);
      throw new Error("Not authorized to update this appointment");
    }
  }
  // Admin (level "2" or higher): no restriction

  appointment.status = status;
  const updatedAppointment = await appointment.save();
  res.json(updatedAppointment);
});

export const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ message: "Appointment deleted successfully" });
});
