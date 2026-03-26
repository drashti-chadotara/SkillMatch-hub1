import { Request, Response } from "express";
import Business from "../models/business.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER BUSINESS
export const registerBusiness = async (req: Request, res: Response) => {
  try {
    const { businessName, email, phone, password, location, website, businessType, hiringSize } = req.body;

    const exists = await Business.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const business = await Business.create({
      businessName,
      email,
      phone,
      password: hashed,
      location,
      website,
      businessType,
      hiringSize,
      status: "active"
    });

    res.status(201).json({ message: "Business registered", business });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// LOGIN BUSINESS
export const loginBusiness = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const business = await Business.findOne({ email });
    if (!business) return res.status(404).json({ message: "Business not found" });

    const match = await bcrypt.compare(password, business.password);
    if (!match) return res.status(401).json({ message: "Incorrect password" });

    if (business.status === "suspended") {
      return res.status(403).json({ message: "Your account is suspended by admin" });
    }

    const token = jwt.sign(
      { id: business._id, email: business.email, role: "business" },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ message: "Login successful", token, business });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET ALL BUSINESSES
export const getAllBusinesses = async (req: Request, res: Response) => {
  try {
    const businesses = await Business.find();
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching businesses", error });
  }
};

// BLOCK BUSINESS
export const blockBusiness = async (req: Request, res: Response) => {
  try {
    await Business.findByIdAndUpdate(req.params.id, { status: "suspended" });
    res.json({ message: "Business suspended" });
  } catch (error) {
    res.status(500).json({ message: "Error blocking business", error });
  }
};

// UNBLOCK BUSINESS
export const unblockBusiness = async (req: Request, res: Response) => {
  try {
    await Business.findByIdAndUpdate(req.params.id, { status: "active" });
    res.json({ message: "Business activated" });
  } catch (error) {
    res.status(500).json({ message: "Error unblocking business", error });
  }
};
export const getBusinessById = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business)
      return res.status(404).json({ message: "Business not found" });

    res.json(business);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateBusinessProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Business.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: "Error updating business profile" });
  }
};

/* ============================
    FORGOT PASSWORD (SEND OTP)
============================ */
export const businessForgotPassword = async (req, res) => {
  const { email } = req.body;

  const business = await Business.findOne({ email });
  if (!business) return res.status(404).json({ message: "Email not found" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  business.otp = otp;
  business.otpExpiry = Date.now() + 2 * 60 * 1000; // valid 2 minutes

  await business.save();

  res.json({ otp });
};

/* ============================
       VERIFY OTP
============================ */
export const businessVerifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const business = await Business.findOne({ email });
  if (!business) return res.json({ success: false });

  if (business.otp !== otp) return res.json({ success: false });
  if (business.otpExpiry < Date.now()) return res.json({ success: false });

  res.json({ success: true });
};

/* ============================
       RESET PASSWORD
============================ */
export const businessResetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  const business = await Business.findOne({ email });
  if (!business) return res.status(404).json({ message: "Email not found" });

  business.password = await bcrypt.hash(newPassword, 10);

  business.otp = null;
  business.otpExpiry = null;

  await business.save();

  res.json({ message: "Password updated successfully" });
};