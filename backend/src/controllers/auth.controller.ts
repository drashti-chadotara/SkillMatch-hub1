import { Request, Response } from "express";
import Worker from "../models/Worker.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER WORKER
export const registerWorker = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password, confirmPassword, location, skillCategory } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const exists = await Worker.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const worker = await Worker.create({
      fullName,
      email,
      phone,
      password: hashed,
      location,
      skillCategory
    });

    return res.status(201).json({ message: "Worker registered", worker });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};

// LOGIN WORKER
// Worker Login
// LOGIN WORKER
export const workerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const worker = await Worker.findOne({ email });
    if (!worker)
      return res.status(404).json({ message: "Worker not found" });

    // BLOCKED CHECK
    if (worker.status === "blocked") {
      return res.status(403).json({ message: "Your account is blocked by admin" });
    }

    const isMatch = await bcrypt.compare(password, worker.password);
    if (!isMatch)
      return res.status(401).json({ message: "Incorrect password" });

    const token = jwt.sign(
      { id: worker._id, email: worker.email, role: "worker" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // ⭐ SEND CLEAN + CORRECT STRUCTURE
    const workerSafe = {
      _id: worker._id,
      name: worker.fullName || worker.fullName,
      email: worker.email,
      phone: worker.phone,
      location: worker.location,
      skillCategory: worker.skillCategory,
      skillScore: worker.skillScore,
      bestScore: worker.bestScore,
      lastScore: worker.lastScore,
      status: worker.status,
    };

    return res.json({
      success: true,
      message: "Login successful",
      token,
      worker: workerSafe,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};