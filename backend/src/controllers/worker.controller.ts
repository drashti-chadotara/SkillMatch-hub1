import { Request, Response } from "express";
import Worker from "../models/Worker.model";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import fs from "fs";

/* GET ALL WORKERS */

export const getAllWorkers = async (req: Request, res: Response) => {
  try {

    const workers = await Worker.find()
      .select("-password -otp -otpExpiry");

    // ✅ FIX old data (string → array)
    workers.forEach((w:any)=>{
      if(typeof w.skillCategory === "string"){
        w.skillCategory = [w.skillCategory];
      }
    });

    res.json(workers);

  } catch (err) {

    res.status(500).json({
      message: "Error fetching workers"
    });

  }
};


/* GET WORKER BY ID */

export const getWorkerById = async (req: Request, res: Response) => {

  try {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {

      return res.status(400).json({
        message: "Invalid Worker ID"
      });

    }

    const worker = await Worker.findById(id)
      .select("-password -otp -otpExpiry");

    if (!worker) {

      return res.status(404).json({
        message: "Worker not found"
      });

    }

    // ✅ FIX old data
   if (Array.isArray(worker.skillCategory)) {
  worker.skillCategory = worker.skillCategory[0] || "";
}

    res.json(worker);

  } catch (err) {

    res.status(500).json({
      message: "Server error",
      err
    });

  }

};


/* BLOCK WORKER */

export const blockWorker = async (req: Request, res: Response) => {

  try {

    await Worker.findByIdAndUpdate(
      req.params.id,
      { status: "blocked" }
    );

    res.json({
      message: "Worker blocked successfully"
    });

  } catch (err) {

    res.status(500).json({
      message: "Error blocking worker"
    });

  }

};


/* UNBLOCK WORKER */

export const unblockWorker = async (req: Request, res: Response) => {

  try {

    await Worker.findByIdAndUpdate(
      req.params.id,
      { status: "active" }
    );

    res.json({
      message: "Worker unblocked successfully"
    });

  } catch (err) {

    res.status(500).json({
      message: "Error unblocking worker"
    });

  }

};


/* FORGOT PASSWORD (OTP SEND) */

export const workerForgotPassword = async (req: Request, res: Response) => {

  const { email } = req.body;

  const worker = await Worker.findOne({ email });

  if (!worker)
    return res.status(404).json({ message: "Email not found" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  worker.otp = otp;
  worker.otpExpiry = Date.now() + 2 * 60 * 1000;

  await worker.save();

  res.json({ otp });

};


/* VERIFY OTP */

export const workerVerifyOtp = async (req: Request, res: Response) => {

  const { email, otp } = req.body;

  const worker = await Worker.findOne({ email });

  if (!worker) return res.json({ success: false });

  if (worker.otp !== otp) return res.json({ success: false });

  if (worker.otpExpiry < Date.now())
    return res.json({ success: false });

  res.json({ success: true });

};


/* RESET PASSWORD */

export const workerResetPassword = async (req: Request, res: Response) => {

  const { email, newPassword } = req.body;

  const worker = await Worker.findOne({ email });

  if (!worker)
    return res.status(404).json({ message: "Email not found" });

  worker.password = await bcrypt.hash(newPassword, 10);

  worker.otp = null;
  worker.otpExpiry = null;

  await worker.save();

  res.json({
    message: "Password updated successfully"
  });

};


/* GET WORKER PROFILE */

export const getWorkerProfile = async (req: any, res: Response) => {

  try {

    const worker = await Worker.findById(req.user.id)
      .select("-password -otp -otpExpiry");

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found"
      });
    }

    // ✅ FIX old array data → convert to string
    if (Array.isArray(worker.skillCategory)) {
      worker.skillCategory = worker.skillCategory[0] || "";
    }

    res.json({
      success: true,
      worker
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};


/* UPDATE WORKER PROFILE */

export const updateWorkerProfile = async (req: any, res: Response) => {
  try {
    const workerId = req.user.id;

    const worker = await Worker.findById(workerId);

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found"
      });
    }

    const {
      fullName,
      email,
      phone,
      location,
      skillCategory,
      status,
      skills
    } = req.body;

    /* ================= BASIC ================= */

    worker.fullName = fullName;
    worker.email = email;
    worker.phone = phone;
    worker.location = location;
    worker.status = status;

    /* ================= CATEGORY (FINAL FIX - STRING) ================= */

    if (skillCategory) {
      try {
        const parsed = JSON.parse(skillCategory);

        // ✅ if array → take first value
        worker.skillCategory = Array.isArray(parsed)
          ? parsed[0]
          : parsed;

      } catch {
        // ✅ if normal string
        worker.skillCategory = skillCategory;
      }
    }

    /* ================= SKILLS ================= */

    if (skills) {
      worker.skills = skills.split(",").map((s: string) => s.trim());
    }

    /* ================= EXISTING PORTFOLIO ================= */

    let existingPortfolio: string[] = [];

    try {
      existingPortfolio = JSON.parse(req.body.existingPortfolio || "[]");
    } catch {
      existingPortfolio = [];
    }

    /* ================= DELETE REMOVED IMAGES ================= */

    const oldImages = worker.portfolio || [];

    const removedImages = oldImages.filter(
      (img: string) => !existingPortfolio.includes(img)
    );

    removedImages.forEach((img: string) => {
      if (fs.existsSync(img)) {
        fs.unlinkSync(img);
      }
    });

    /* ================= NEW PORTFOLIO ================= */

    let newPortfolio: string[] = [];

    if (req.files?.portfolioImages) {
      newPortfolio = req.files.portfolioImages.map((file: any) =>
        file.path.replace(/\\/g, "/")
      );
    }

    worker.portfolio = [...existingPortfolio, ...newPortfolio];

    /* ================= CERTIFICATIONS ================= */

    let certs: any[] = [];

    if (req.body.certifications) {
      certs = JSON.parse(req.body.certifications);
    }

    if (req.files?.certImages) {
      certs = certs.map((c: any, i: number) => ({
        ...c,
        image: req.files.certImages[i]
          ? req.files.certImages[i].path.replace(/\\/g, "/")
          : ""
      }));
    }

    if (certs.length > 0) {
      worker.certifications.push(...certs);
    }

    /* ================= SAVE ================= */

    await worker.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      worker
    });

  } catch (err) {
    console.log("UPDATE ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


/* SUBMIT SCORE */

export const submitScore = async (req, res) => {

  try {

    const { workerId, score } = req.body;

    const worker = await Worker.findById(workerId);

    if (!worker) {
      return res.status(404).json({
        success:false,
        message:"Worker not found"
      });
    }

    const best = Math.max(worker.bestScore || 0, score);

    worker.lastScore = score;
    worker.bestScore = best;
    worker.skillScore = score;

    await worker.save();

    res.json({
      success:true,
      message:"Score saved"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success:false,
      message:"Server error"
    });

  }

};