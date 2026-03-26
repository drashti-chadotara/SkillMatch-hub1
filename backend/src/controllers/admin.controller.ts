import { Request, Response } from "express";
import Admin from "../models/Admin.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ==========================
// ADMIN LOGIN
// ==========================
export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch)
      return res.status(401).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET!, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      token,
      admin,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ==========================
// GET ADMIN PROFILE
// ==========================
export const getAdminProfile = async (req: Request, res: Response) => {
  try {
    const admin = await Admin.findById(req.params.id).select("-password");

    if (!admin) return res.status(404).json({ message: "Admin not found" });

    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ==========================
// UPDATE PROFILE
// ==========================
export const updateAdminProfile = async (req: Request, res: Response) => {
  try {

    const data: any = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      city: req.body.city,
      role: req.body.role,
      status: req.body.status
    };

    if (req.file) {
      data.avatar = "/uploads/" + req.file.filename;
    }

    const updated = await Admin.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    ).select("-password");

    if (!updated) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json({
      message: "Profile Updated Successfully",
      admin: updated
    });

  } catch (error) {
    console.log("ADMIN UPDATE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};