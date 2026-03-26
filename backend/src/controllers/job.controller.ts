
import { Request, Response } from "express";
import Job from "../models/job.model";
import Worker from "../models/Worker.model";

/* ================= MATCH WORKERS ================= */

export const getMatchedWorkers = async (req: Request, res: Response) => {
  try {

    const category = (req.params.category || "")
      .toLowerCase()
      .replace(/-/g," ")
      .trim();

    const workers = await Worker.find();

    const filtered = workers.filter((w:any)=>
      w.status === "active" &&
      w.skillCategory
        ?.toLowerCase()
        .replace(/-/g," ")
        .trim() === category
    );

    filtered.sort((a,b)=>
      (b.skillScore || 0) - (a.skillScore || 0)
    );

    res.json({
      success:true,
      workers:filtered
    });

  } catch (error) {

    console.log("MATCH ERROR:",error);

    res.status(500).json({
      success:false,
      message:"Failed to fetch matched workers"
    });

  }
};

/* ================= POST JOB ================= */

export const postJob = async (req: Request, res: Response) => {
  try {

    console.log("JOB DATA:",req.body);

    const jobData = {
      ...req.body,
      category:req.body.category?.toLowerCase()
    };

    const job = await Job.create(jobData);

    res.status(201).json({
      success:true,
      job
    });

  } catch (err) {

    console.log("JOB POST ERROR:",err);

    res.status(500).json({
      success:false,
      message:"Failed to post job"
    });

  }
};

/* ================= GET JOBS BY CATEGORY ================= */

export const getJobsByCategory = async (req: Request, res: Response) => {
  try {

    const category = (req.params.category || "")
      .toLowerCase()
      .replace(/-/g," ")
      .trim();

    const jobs = await Job.find();

    const filtered = jobs.filter((j:any)=>
      j.category
        ?.toLowerCase()
        .replace(/-/g," ")
        .trim() === category
    );

    res.json({
      success:true,
      jobs:filtered
    });

  } catch (err) {

    console.log("FETCH JOBS ERROR:",err);

    res.status(500).json({
      success:false,
      message:"Error fetching jobs"
    });

  }
};

/* ================= GET JOBS BY BUSINESS ================= */

export const getJobsByBusiness = async (req: Request, res: Response) => {
  try {

    const { businessId } = req.params;

    const jobs = await Job.find({ businessId })
      .sort({ createdAt:-1 });

    res.json({
      success:true,
      jobs
    });

  } catch (err) {

    console.log("FETCH BUSINESS JOBS ERROR:",err);

    res.status(500).json({
      success:false,
      message:"Failed to fetch business jobs"
    });

  }
};

/* ================= ADMIN ACTIVE JOBS ================= */

export const getAllJobs = async (req: Request, res: Response) => {
  try {

    const jobs = await Job.find()
      .populate("businessId", "businessName")
      .sort({ createdAt: -1 });

    const formatted = jobs.map((j: any) => ({
      _id: j._id,
      jobTitle: j.jobTitle,
      category: j.category,
      businessName: j.businessId?.businessName || "Unknown",
      status: j.status || "active"   // 🔥 MUST
    }));

    res.json({
      success: true,
      jobs: formatted
    });

  } catch (err) {
    console.log("GET ALL JOBS ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs"
    });
  }
};

/* ================= DELETE JOB ================= */

export const toggleJobStatus = async (req:any,res:any)=>{
try{

const { jobId } = req.params;
const { status } = req.body;

const job = await Job.findByIdAndUpdate(
jobId,
{ status },
{ new:true }
);

if(!job){
return res.status(404).json({
success:false,
message:"Job not found"
});
}

res.json({
success:true,
job
});

}catch(err){

console.log("STATUS UPDATE ERROR:",err);

res.status(500).json({
success:false,
message:"Status update error"
});

}
};

/* ================= UPDATE JOB ================= */

export const updateJob = async (req:any,res:any)=>{
try{

const { jobId } = req.params

const updatedJob = await Job.findByIdAndUpdate(
jobId,
req.body,
{ new:true }
)

if(!updatedJob){
return res.status(404).json({
success:false,
message:"Job not found"
})
}

res.json({
success:true,
job:updatedJob
})

}catch(err){

console.log("UPDATE JOB ERROR:",err)

res.status(500).json({
success:false,
message:"Update job error"
})

}
};

/* ================= REPOST JOB ================= */

export const repostJob = async (req:any,res:any)=>{
  try {

    const { jobId } = req.params;

    const job = await Job.findByIdAndUpdate(
      jobId,
      { status:"active" },
      { new:true }
    );

    res.json({
      success:true,
      job
    });

  } catch(err){

    res.status(500).json({
      success:false,
      message:"Repost error"
    });

  }
};

