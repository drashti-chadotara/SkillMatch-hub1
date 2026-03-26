import { Request, Response } from "express";
import HireRequest from "../models/hireRequest.model";
import Worker from "../models/Worker.model";
import Job from "../models/job.model";
import Chat from "../models/chat.model";   // ADD THIS
/* ================= BUSINESS → SEND HIRE REQUEST ================= */

export const sendHireRequest = async (req: Request, res: Response) => {

try{

const { businessId, workerId, jobId } = req.body;

const existing = await HireRequest.findOne({
businessId,
workerId,
jobId
});

if(existing){
return res.json({
success:false,
message:"Request already sent"
});
}

const request = await HireRequest.create({
businessId,
workerId,
jobId,
status:"pending"
});

res.status(201).json({
success:true,
request
});

}catch(err){

console.log("SEND REQUEST ERROR:",err);

res.status(500).json({
success:false,
message:"Server error"
});

}

};

/* ================= WORKER → SEND REQUEST ================= */

export const workerSendRequest = async (req: Request, res: Response) => {

try{

const { workerId, businessId, jobId } = req.body;

/* check existing request */

const existing = await HireRequest.findOne({
workerId,
businessId,
jobId
});

if(existing){

return res.json({
success:false,
message:"Request already sent"
});

}

/* create request */

const request = await HireRequest.create({
workerId,
businessId,
jobId,
status:"pending"
});

res.status(201).json({
success:true,
request
});

}catch(err){

console.log("WORKER SEND REQUEST ERROR:",err);

res.status(500).json({
success:false,
message:"Server error"
});

}

};


/* ================= WORKER → SEE ALL REQUESTS ================= */

export const getWorkerRequests = async (req: Request, res: Response) => {
  try {
    const { workerId } = req.params;

    const requests = await HireRequest.find({
      workerId
    })
    .populate("businessId", "businessName")
    .populate("jobId", "jobTitle");

    res.json({
      success: true,
      requests
    });

  } catch (err) {
    console.log("GET WORKER REQUEST ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Error fetching requests"
    });
  }
};



/* ================= WORKER → ACCEPT / REJECT ================= */



export const updateHireStatus = async (req: Request, res: Response) => {

try{

const { requestId } = req.params;
const { status } = req.body;

/* UPDATE REQUEST STATUS */

const updated = await HireRequest.findByIdAndUpdate(
requestId,
{ status },
{ new:true }
);

if(!updated){
return res.status(404).json({
success:false,
message:"Request not found"
});
}

/* ================= CREATE CHAT WHEN ACCEPTED ================= */

if(status === "accepted"){

const existingChat = await Chat.findOne({
businessId: updated.businessId,
workerId: updated.workerId,
jobId: updated.jobId
});

if(!existingChat){

await Chat.create({
businessId: updated.businessId,
workerId: updated.workerId,
jobId: updated.jobId,
lastMessage:"",
lastMessageTime:null
});

}

}

/* ============================================================= */

res.json({
success:true,
updated
});

}catch(err){

console.log("UPDATE STATUS ERROR:",err);

res.status(500).json({
success:false,
message:"Error updating status"
});

}

};



/* ================= WORKER → REQUEST COUNT ================= */

export const getRequestCount = async (req: Request, res: Response) => {

try{

const { workerId } = req.params;

const count = await HireRequest.countDocuments({
workerId,
status:"pending"
});

res.json({
success:true,
count
});

}catch(err){

res.status(500).json({
success:false,
message:"Error fetching notification count"
});

}

};



/* ================= WORKER → REQUEST STATUS ================= */

export const getRequestStatus = async (req: Request, res: Response) => {

try{

const { workerId, jobId } = req.query;

if(!workerId || !jobId){

return res.status(400).json({
success:false,
message:"workerId and jobId required"
});

}

const request = await HireRequest.findOne({
workerId,
jobId
})
.populate("businessId","businessName")
.populate("jobId","jobTitle");

res.json({
success:true,
request
});

}catch(err){

console.log("STATUS ERROR:",err);

res.status(500).json({
success:false,
message:"Error fetching request status"
});

}

};



/* ================= ADMIN → COMPLETED MATCHES ================= */

export const getCompletedMatches = async (req: Request, res: Response) => {

try{

const matches = await HireRequest.find({
status:"completed"
})
.populate("workerId","fullName")
.populate("businessId","businessName")
.populate("jobId","jobTitle");

const formatted = matches.map((m:any)=>({

workerName: m.workerId?.fullName,
businessName: m.businessId?.businessName,
jobTitle: m.jobId?.jobTitle

}));

res.json(formatted);

}catch(error){

res.status(500).json({
message:"Completed matches error",
error
});

}

};



/* ================= WORKER → MARK WORK DONE ================= */

export const markWorkDone = async (req:any,res:any)=>{

try{

const { requestId } = req.params;

const request = await HireRequest.findByIdAndUpdate(
requestId,
{ status:"completed" },
{ new:true }
);

if(request){

/* mark job completed */

await Job.findByIdAndUpdate(
request.jobId,
{ status:"completed" }
);

/* increase worker jobs */

await Worker.findByIdAndUpdate(
request.workerId,
{ $inc:{ jobs:1 } }
);

}

res.json({
success:true,
request
});

}catch(err){

console.log(err);

res.status(500).json({
message:"Work complete error"
});

}

};



/* ================= CANCEL HIRE REQUEST ================= */

export const cancelHireRequest = async (req:any,res:any)=>{

try{

const { businessId, workerId, jobId } = req.body;

await HireRequest.findOneAndDelete({
businessId,
workerId,
jobId
});

res.json({
success:true,
message:"Request cancelled"
});

}catch(err){

res.status(500).json({
success:false,
message:"Cancel request error"
});

}

};



/* ================= BUSINESS → SEE ALL REQUESTS ================= */

export const getBusinessRequests = async (req:any,res:any)=>{

try{

const { businessId } = req.params;

const requests = await HireRequest.find({
businessId
})
.populate("workerId","fullName skillCategory location")
.populate("jobId","jobTitle category location salary");

res.json({
success:true,
requests
});

}catch(err){

res.status(500).json({
success:false,
message:"Error fetching business requests"
});

}

};



/* ================= BUSINESS → COMPLETED JOBS ================= */

export const getCompletedJobsByBusiness = async (req:any,res:any)=>{

try{

const { businessId } = req.params;

const requests = await HireRequest.find({
businessId,
status:"completed"
})
.populate("workerId","fullName skillCategory location")
.populate("jobId");

const jobs = await Promise.all(

requests.map(async (r:any)=>{

let job = r.jobId;

if(!job){
job = await Job.findById(r.jobId);
}

return{
_id:r._id,
workerId:r.workerId,
jobId:job
}

})

);

res.json({
success:true,
jobs
});

}catch(err){

console.log("COMPLETED JOB ERROR:",err);

res.status(500).json({
success:false,
message:"Error fetching completed jobs"
});

}

};
