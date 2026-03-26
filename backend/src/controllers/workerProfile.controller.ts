import { Request, Response } from "express";
import Worker from "../models/Worker.model";

/* ==============================
   GET WORKER PROFILE
================================ */

export const getWorkerProfile = async (req: Request, res: Response) => {
  try {

    const { workerId } = req.params;

    const worker = await Worker.findById(workerId)
      .select("-password -otp -otpExpiry");

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found"
      });
    }

    res.json(worker);

  } catch (error) {

    console.log("PROFILE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch worker profile"
    });

  }
};


/* ==============================
   UPDATE WORKER PROFILE
================================ */

export const updateWorkerProfile = async (req: Request, res: Response) => {

  try {

    const { workerId } = req.params;

    const updated = await Worker.findByIdAndUpdate(
      workerId,
      req.body,
      { new: true }
    ).select("-password -otp -otpExpiry");

    res.json(updated);

  } catch (error) {

    console.log("UPDATE PROFILE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Profile update failed"
    });

  }

};