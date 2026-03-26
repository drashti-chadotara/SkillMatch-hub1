import { Request, Response } from "express";
import Worker from "../models/Worker.model";
import Business from "../models/business.model";
import Job from "../models/job.model";
import HireRequest from "../models/hireRequest.model";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {

    const totalWorkers = await Worker.countDocuments();
    const totalBusinesses = await Business.countDocuments();

    const activeJobs = await Job.countDocuments({
      status: { $in: ["active", null] }
    });

    const completedMatches = await HireRequest.countDocuments({
      status: "completed"
    });

    /* RECENT */

    const recentWorkers = await Worker.find()
      .sort({ createdAt: -1 })
      .limit(2);

    const recentBusinesses = await Business.find()
      .sort({ createdAt: -1 })
      .limit(2);

    const recentJobs = await Job.find()
      .sort({ createdAt: -1 })
      .limit(2)
      .select("jobTitle status createdAt");

    const recentActivities = [

      ...recentWorkers.map((w: any) => ({
        action: "New worker registered",
        name: w.fullName,
        time: w.createdAt
      })),

      ...recentBusinesses.map((b: any) => ({
        action: "New business registered",
        name: b.businessName,
        time: b.createdAt
      })),

      ...recentJobs.map((j: any) => ({
        action: `Job ${j.status || "active"}`,
        name: j.jobTitle,
        time: j.createdAt
      }))

    ];

    res.json({
      success: true,
      totalWorkers,
      totalBusinesses,
      activeJobs,
      completedMatches,
      recentActivities
    });

  } catch (error) {

    console.log("Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Dashboard Error"
    });

  }
};