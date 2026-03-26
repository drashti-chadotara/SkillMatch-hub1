import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import WorkerNavbar from "./WorkerNavbar";

import {
Target,
MapPin,
Clock,
Building,
IndianRupee,
CheckCircle
} from "lucide-react";

import axios from "axios";

interface JobType{
_id:string
jobTitle:string
location:string
salary:string
jobType:string
description:string
requirements:string
businessId:string
status:string
}

export default function JobMatches(){

const worker =
JSON.parse(localStorage.getItem("workerData") || "{}")

const category =
worker.skillCategory?.toLowerCase()

const navigate = useNavigate();

const [tab,setTab] =
useState("matched")

const [matchedJobs,setMatchedJobs] =
useState<JobType[]>([])

const [acceptedJobs,setAcceptedJobs] =
useState<JobType[]>([])

const [completedJobs,setCompletedJobs] =
useState<JobType[]>([])

const [requestIds,setRequestIds] =
useState<any>({})

const [sentRequests,setSentRequests] =
useState<any>({})


/* ================= FETCH JOBS ================= */

useEffect(()=>{

if(!category) return

const loadJobs = async()=>{

try{

const res =
await axios.get(
`http://localhost:5000/api/jobs/category/${category}`
)

const jobs = res.data.jobs

const matched:any[] = []
const accepted:any[] = []
const completed:any[] = []

for(const job of jobs){

const r =
await axios.get(
"http://localhost:5000/api/hire/status",
{
params:{
workerId:worker._id,
jobId:job._id
}
}
)

const request = r.data.request

if(!request){
matched.push(job)
continue
}

if(request.status==="pending"){

matched.push(job)

setSentRequests((prev:any)=>({
...prev,
[job._id]:true
}))

}

if(request.status==="accepted"){

accepted.push(job)

setRequestIds((prev:any)=>({
...prev,
[job._id]:request._id
}))

}

if(request.status==="completed"){
completed.push(job)
}

}

setMatchedJobs(matched)
setAcceptedJobs(accepted)
setCompletedJobs(completed)

}catch(err){
console.log(err)
}

}

loadJobs()

},[category])


/* ================= SEND REQUEST ================= */

const sendRequest = async(job:JobType)=>{

try{

await axios.post(
"http://localhost:5000/api/hire/worker-send-request",
{
workerId:worker._id,
businessId:job.businessId,
jobId:job._id
}
)

setSentRequests((prev:any)=>({
...prev,
[job._id]:true
}))

}catch(err){
console.log(err)
}

}

const giveReview = (job: any) => {
  navigate(`business/reviews${job.businessId}/${job._id}`);
};
/* ================= CHAT ================= */

const startChat = async(businessId:string,jobId:string)=>{

try{

const res = await axios.post(
"http://localhost:5000/api/chat/create",
{
businessId,
workerId:worker._id,
jobId
}
)

const chatId = res.data.chat._id

navigate(`/worker/chat/${chatId}`)

}catch(err){
console.log(err)
}

}


/* ================= WORK DONE ================= */

const markDone = async(jobId:string)=>{

try{

await axios.put(
`http://localhost:5000/api/hire/complete/${requestIds[jobId]}`
)

setAcceptedJobs(prev =>
prev.filter(j=>j._id!==jobId)
)

const job =
acceptedJobs.find(j=>j._id===jobId)

if(job){

setCompletedJobs(prev =>[
...prev,
job
])

}

}catch(err){
console.log(err)
}

}


/* ================= UI ================= */

return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

<WorkerNavbar/>

<div className="max-w-7xl mx-auto px-4 py-8">

<Link
to="/worker/dashboard"
className="flex items-center gap-2 text-gray-600 mb-6"
>
<Target className="w-5 h-5"/>
Back to Dashboard
</Link>


{/* HEADER */}

<div className="bg-white p-6 rounded-xl shadow mb-8">

<h1 className="text-3xl font-bold mb-4">
Worker Jobs
</h1>

<div className="flex gap-6 border-b">

<button
onClick={()=>setTab("matched")}
className={`pb-2 ${
tab==="matched"
?"border-b-2 border-blue-600 text-blue-600"
:"text-gray-500"
}`}
>
Matched Jobs
</button>

<button
onClick={()=>setTab("accepted")}
className={`pb-2 ${
tab==="accepted"
?"border-b-2 border-purple-600 text-purple-600"
:"text-gray-500"
}`}
>
Accepted Work
</button>

<button
onClick={()=>setTab("completed")}
className={`pb-2 ${
tab==="completed"
?"border-b-2 border-green-600 text-green-600"
:"text-gray-500"
}`}
>
Completed Work
</button>

</div>

</div>


{/* ================= MATCHED JOBS ================= */}

{tab==="matched" &&(

<div className="space-y-6">

{matchedJobs.length===0 &&(

<div className="bg-white p-10 text-center rounded-xl shadow">
No matched jobs
</div>

)}

{matchedJobs.map(job=>(

<div
key={job._id}
className={`p-6 rounded-xl shadow transition ${
job.status==="inactive"
? "bg-gray-100 opacity-70"
: "bg-white hover:shadow-lg"
}`}
>

<div className="flex justify-between items-center">

<h2 className="text-xl font-bold flex items-center gap-2">
<Building className="w-5 h-5 text-blue-500"/>
{job.jobTitle}
</h2>

<span className={`px-3 py-1 text-xs rounded-full ${
job.status==="active"
? "bg-green-100 text-green-600"
: "bg-gray-200 text-gray-500"
}`}>
{job.status==="active" ? "Active" : "Inactive"}
</span>

</div>

<div className="grid md:grid-cols-3 gap-4 mt-4 text-gray-600">

<div className="flex gap-2 items-center">
<MapPin className="w-5 h-5"/>
{job.location}
</div>

<div className="flex gap-2 items-center">
<IndianRupee className="w-5 h-5"/>
{job.salary}
</div>

<div className="flex gap-2 items-center">
<Clock className="w-5 h-5"/>
{job.jobType}
</div>

</div>

<div className="mt-4">
<h3 className="font-semibold text-gray-800">
Job Description
</h3>
<p className="text-gray-600 mt-1">
{job.description}
</p>
</div>

<div className="mt-3">
<h3 className="font-semibold text-gray-800">
Requirements
</h3>
<p className="text-gray-600 mt-1">
{job.requirements}
</p>
</div>

<div className="flex gap-4 mt-5">

<button
disabled={job.status==="inactive" || sentRequests[job._id]}
onClick={()=>sendRequest(job)}
className={`px-4 py-2 rounded-lg text-white ${
sentRequests[job._id]
? "bg-gray-400 cursor-not-allowed"
: "bg-green-500 hover:bg-green-600"
}`}
>
{sentRequests[job._id]
? "Request Sent"
: "Send Request"}
</button>

<button
disabled={job.status==="inactive"}
onClick={()=>startChat(job.businessId,job._id)}
className={`px-4 py-2 rounded-lg text-white ${
job.status==="inactive"
? "bg-gray-400 cursor-not-allowed"
: "bg-blue-500 hover:bg-blue-600"
}`}
>
Chat with Business
</button>

</div>

</div>

))}

</div>

)}


{/* ================= ACCEPTED ================= */}

{tab==="accepted" &&(

<div className="space-y-6">

{acceptedJobs.length===0 &&(
<div className="bg-white p-10 text-center rounded-xl shadow">
No accepted work
</div>
)}

{acceptedJobs.map(job=>(

<div key={job._id}
className="bg-white p-6 rounded-xl shadow border border-purple-200">

<div className="flex justify-between items-center">

<h2 className="text-xl font-bold">
{job.jobTitle}
</h2>

<button
onClick={()=>markDone(job._id)}
className="bg-purple-500 text-white px-4 py-2 rounded-lg">
Mark Work Done
</button>

</div>

<p className="text-gray-600 mt-2">
Location: {job.location}
</p>

</div>

))}

</div>

)}


{/* ================= COMPLETED ================= */}

{tab==="completed" &&(

<div className="space-y-6">

{completedJobs.length===0 &&(
<div className="bg-white p-10 text-center rounded-xl shadow">
No completed work
</div>
)}

{completedJobs.map(job=>(

<div key={job._id}
className="bg-white p-6 rounded-xl shadow border border-green-200">

<div className="flex justify-between items-center">

<div>

<h2 className="text-xl font-bold">
{job.jobTitle}
</h2>

<p className="text-gray-600">
Location: {job.location}
</p>

<p className="text-gray-600">
Salary: {job.salary}
</p>

</div>

<div className="flex items-center gap-3">

  <span className="flex items-center gap-2 text-green-600">
    <CheckCircle className="w-5 h-5"/>
    Completed
  </span>

  <button
    onClick={() => giveReview(job)}
    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm"
  >
    Give Review ⭐
  </button>

</div>

</div>

</div>

))}

</div>

)}

</div>

</div>

)

}