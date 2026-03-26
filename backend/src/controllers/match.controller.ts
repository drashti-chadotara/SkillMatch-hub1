import { Request, Response } from "express";
import Job from "../models/job.model";
import Worker from "../models/Worker.model";

export const matchWorkers = async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const workers = await Worker.find({ skillCategory: job.category });

    return res.json({
      job,
      matchedWorkers: workers,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server Error", err });
  }
};
export const assignWorker = async (req: Request, res: Response) => {
  try {
    const { jobId, workerId } = req.body;

    const job = await Job.findByIdAndUpdate(
      jobId,
      { workerId, status: "matched" },
      { new: true }
    );

    return res.json({ message: "Worker assigned", job });
  } catch (err) {
    return res.status(500).json({ message: "Server Error", err });
  }
};

export const completeJob = async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findByIdAndUpdate(
      jobId,
      { status: "completed" },
      { new: true }
    );

    return res.json({
      message: "Job Completed",
      job,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server Error", err });
  }
};