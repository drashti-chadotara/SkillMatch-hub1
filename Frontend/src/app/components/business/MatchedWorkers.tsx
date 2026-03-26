
import { useEffect, useState } from "react";
import { Briefcase, Power, PowerOff } from "lucide-react";
import BusinessNavbar from "./BusinessNavbar";
import axios from "axios";
import { Link } from "react-router-dom";

export default function BusinessJobs(){

const business =
JSON.parse(localStorage.getItem("businessData") || "{}");

const [tab,setTab] = useState("active");

const [activeJobs,setActiveJobs] = useState<any[]>([]);
const [inactiveJobs,setInactiveJobs] = useState<any[]>([]);
const [completedJobs,setCompletedJobs] = useState<any[]>([]);

const [workers,setWorkers] = useState<any>({});
const [requestStatus,setRequestStatus] = useState<any>({});


/* ================= FETCH JOBS ================= */

const fetchJobs = async ()=>{

const res = await axios.get(
`http://localhost:5000/api/jobs/business/${business._id}`
);

const jobs = res.data.jobs || [];

setActiveJobs(jobs.filter((j:any)=> j.status==="active"));
setInactiveJobs(jobs.filter((j:any)=> j.status==="inactive"));

jobs.forEach((job:any)=>{
fetchWorkers(job.category,job._id);
});

};


/* ================= FETCH COMPLETED JOBS ================= */

const fetchCompletedJobs = async ()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/hire/completed/${business._id}`
);

setCompletedJobs(res.data.jobs || []);

}catch(err){
console.log(err);
}

};


/* ================= FETCH WORKERS ================= */

const fetchWorkers = async(category:string,jobId:string)=>{

const res = await axios.get(
`http://localhost:5000/api/jobs/workers/${category}`
);

setWorkers((prev:any)=>({
...prev,
[jobId]:res.data.workers
}));

};


/* ================= SEND REQUEST ================= */

const sendHireRequest = async(workerId:string,jobId:string)=>{

await axios.post(
"http://localhost:5000/api/hire/send-request",
{
workerId,
businessId:business._id,
jobId
}
);

setRequestStatus((prev:any)=>({
...prev,
[`${workerId}-${jobId}`]:"pending"
}));

};


/* ================= TOGGLE JOB STATUS ================= */

const toggleJobStatus = async (jobId:string,status:string)=>{

try{

await axios.put(
`http://localhost:5000/api/jobs/status/${jobId}`,
{ status }
);

fetchJobs();

}catch(err){
console.log(err);
}

};


/* ================= LOAD ================= */

useEffect(()=>{

fetchJobs();
fetchCompletedJobs();

},[]);



/* ================= JOB CARD ================= */

const JobCard = ({job}:any)=>{

return(

<div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition border">

<div className="flex justify-between items-center">

<div>

<div className="flex items-center gap-2">
<Briefcase className="w-6 h-6 text-teal-600"/>
<h2 className="text-xl font-bold">{job.jobTitle}</h2>
</div>

<p className="text-gray-600">{job.category}</p>
<p className="text-gray-500">{job.location}</p>

</div>


{/* STATUS BUTTON */}

{job.status==="active" ? (

<button
onClick={()=>toggleJobStatus(job._id,"inactive")}
className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
>
<Power size={16}/> Active
</button>

):( 

<button
onClick={()=>toggleJobStatus(job._id,"active")}
className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
>
<PowerOff size={16}/> Inactive
</button>

)}

</div>
<div className="flex gap-3 mt-4">

<button
onClick={()=>{
localStorage.setItem("selectedJob",JSON.stringify(job))
window.location.href="/business/job-details"
}}
className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
>
View Details
</button>

</div>


{/* MATCHED WORKERS */}

<div className="mt-6 space-y-3">

<h3 className="font-semibold text-gray-700">
Matched Workers
</h3>

{workers[job._id]?.map((worker:any)=>{

const key = `${worker._id}-${job._id}`;

return(

<div
key={key}
className="bg-gray-50 p-4 rounded-lg flex justify-between items-center"
>

<div>
<h4 className="font-semibold">{worker.fullName}</h4>
<p className="text-sm text-gray-600">{worker.skillCategory}</p>
</div>

<div className="flex gap-2">

<Link
to={`/business/worker-profile/${worker._id}`}
className="px-3 py-1 bg-gray-200 rounded"
>
View
</Link>

{job.status==="active" && (

<button
onClick={()=>sendHireRequest(worker._id,job._id)}
className="px-3 py-1 bg-green-500 text-white rounded"
>
Hire
</button>

)}

</div>

</div>

)

})}

</div>

</div>

)

}



return(

<>

<BusinessNavbar/>

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 px-6 pt-10">

<div className="max-w-6xl mx-auto">

<h1 className="text-3xl font-bold mb-6">
Business Jobs
</h1>


{/* ================= TABS ================= */}

<div className="flex gap-4 mb-8">

<button
onClick={()=>setTab("active")}
className={`px-6 py-2 rounded-lg font-semibold ${
tab==="active"
? "bg-teal-500 text-white"
: "bg-white shadow"
}`}
>
Active Jobs
</button>

<button
onClick={()=>setTab("inactive")}
className={`px-6 py-2 rounded-lg font-semibold ${
tab==="inactive"
? "bg-orange-500 text-white"
: "bg-white shadow"
}`}
>
Inactive Jobs
</button>

<button
onClick={()=>setTab("completed")}
className={`px-6 py-2 rounded-lg font-semibold ${
tab==="completed"
? "bg-green-500 text-white"
: "bg-white shadow"
}`}
>
Completed Jobs
</button>

</div>


{/* ACTIVE */}

{tab==="active" &&(

<div className="space-y-6">

{activeJobs.length===0 &&
<div className="bg-white p-10 rounded-xl shadow text-center">
No active jobs
</div>
}

{activeJobs.map((job:any)=>(<JobCard key={job._id} job={job}/>))}

</div>

)}


{/* INACTIVE */}

{tab==="inactive" &&(

<div className="space-y-6">

{inactiveJobs.length===0 &&
<div className="bg-white p-10 rounded-xl shadow text-center">
No inactive jobs
</div>
}

{inactiveJobs.map((job:any)=>(<JobCard key={job._id} job={job}/>))}

</div>

)}


{/* COMPLETED */}

{tab==="completed" &&(

<div className="space-y-6">

{completedJobs.length===0 &&
<div className="bg-white p-10 rounded-xl shadow text-center">
No completed jobs
</div>
}

{completedJobs.map((item:any,index:number)=>{

const job = item.jobId || {};
const worker = item.workerId || {};

return(

<div key={index} className="bg-white p-6 rounded-xl shadow border">

<h2 className="text-xl font-bold">{job.jobTitle}</h2>

<p>Category: {job.category}</p>
<p>Location: {job.location}</p>
<p>Salary: {job.salary}</p>
<p>Worker: {worker.fullName}</p>

<Link
to={`/business/review-worker/${worker._id}`}
className="inline-block mt-3 bg-purple-500 text-white px-4 py-2 rounded"
>
Review Worker
</Link>

</div>

)

})}

</div>

)}

</div>

</div>

</>

);

}
