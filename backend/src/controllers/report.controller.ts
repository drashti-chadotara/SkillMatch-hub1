import { Request, Response } from "express";

// Correct file names as per your project
import Worker from "../models/Worker.model";
import Business from "../models/business.model"; 
import Job from "../models/job.model"; // Jobs = Matches

export const getReports = async (req: Request, res: Response) => {
  try {
    // Total Counts
    const workers = await Worker.countDocuments();
    const businesses = await Business.countDocuments();
    const matches = await Job.countDocuments(); // job = match

    // Category-wise workers
    const workerByCategory = await Worker.aggregate([
      { $group: { _id: "$skillCategory", count: { $sum: 1 } } },
    ]);

    // Monthly registrations
    const monthly = await Worker.aggregate([
      {
        $group: {
          _id: { month: { $month: "$createdAt" } },
          workers: { $sum: 1 },
        },
      },
      { $sort: { "_id.month": 1 } },
    ]);

    res.json({
      totals: { workers, businesses, matches },
      workerByCategory,
      monthly,
    });

  } catch (err) {
    console.log("Report Error:", err);
    res.status(500).json({ message: "Server error", err });
  }
};