import asyncHandler from "express-async-handler";
import Newsletter from "../models/newsletterModel.js";

export const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error("Email is required");
  }

  const existing = await Newsletter.findOne({ email });
  if (existing) {
    return res.status(200).json({ message: "Already subscribed!" });
  }

  await Newsletter.create({ email });
  res.status(201).json({ message: "Subscribed successfully!" });
});
