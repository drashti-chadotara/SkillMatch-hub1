import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Users,
  CheckCircle,
  Clock,
  Plus
} from "lucide-react";

import BusinessNavbar from "./BusinessNavbar";
import axios from "axios";

export default function BusinessDashboard(){

const business =
JSON.parse(localStorage.getItem("businessData") || "{}");

const businessId = business?._id;

const [jobs,setJobs] = useState<any[]>([]);
const [requests,setRequests] = useState<any[]>([]);
const [matches,setMatches] = useState<any[]>([]);

const [loading,setLoading] = useState(true);


/* ================= LOAD DASHBOARD ================= */

useEffect(()=>{

if(!businessId) return;

const loadDashboard = async()=>{

try{

/* ================= JOBS ================= */

const jobRes = await axios.get(
`http://localhost:5000/api/jobs/business/${businessId}`
);

const jobList = jobRes.data.jobs || [];

setJobs(jobList);


/* ================= MATCHED WORKERS ================= */

let allMatches:any[] = [];

for(const job of jobList){

const category = job.category?.toLowerCase();

if(!category) continue;

const res = await axios.get(
`http://localhost:5000/api/jobs/workers/${category}`
);

allMatches = [...allMatches,...res.data.workers];

}

/* remove duplicate workers */

const uniqueWorkers = Array.from(
new Map(allMatches.map((w:any)=>[w._id,w])).values()
);

setMatches(uniqueWorkers);


/* ================= HIRE REQUESTS ================= */

const requestRes = await axios.get(
`http://localhost:5000/api/hire/business/${businessId}`
);

setRequests(requestRes.data.requests || []);

}catch(err){

console.log("Dashboard error:",err);

}

setLoading(false);

};

loadDashboard();

},[businessId]);


/* ================= CHAT ================= */

const startChat = async(workerId:string,jobId:string)=>{

try{

const res = await axios.post(
"http://localhost:5000/api/chat/create",
{
businessId,
workerId,
jobId
}
)

const chatId = res.data.chat._id;

window.location.href = `/business/chat/${chatId}`;

}catch(err){
console.log(err);
}

};


/* ================= SEND HIRE REQUEST ================= */

const sendRequest = async(workerId:string,jobId:string)=>{

try{

await axios.post(
"http://localhost:5000/api/hire/send-request",
{
businessId,
workerId,
jobId
}
);

alert("Hire request sent");

}catch(err){
console.log(err);
}

};


/* ================= COUNTS ================= */

const activeJobs =
jobs.filter((job:any)=> job.status === "active").length;

const inactiveJobs =
jobs.filter((job:any)=> job.status === "inactive").length;

const completedJobs = new Set(
requests
.filter((r:any)=> r.status === "completed")
.map((r:any)=> r.jobId)
).size;

const pendingRequests =
requests.filter((r:any)=> r.status === "pending").length;


/* ================= LOADING ================= */

if(loading){

return(

<div className="min-h-screen flex items-center justify-center text-xl">
Loading dashboard...
</div>

);

}


return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

<BusinessNavbar/>

<div className="max-w-7xl mx-auto px-4 py-8">


{/* ================= WELCOME ================= */}

<div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl shadow-lg p-8 text-white mb-8">

<h2 className="text-3xl font-bold mb-2">
Welcome back, {business.businessName}
</h2>

<p className="text-teal-100">
Manage your jobs and hire skilled workers
</p>

</div>



{/* ================= STATS ================= */}

<div className="grid md:grid-cols-5 gap-6 mb-8">


{/* ACTIVE JOBS */}

<div className="bg-white rounded-xl shadow-md p-6">

<div className="flex items-center justify-between mb-4">

<Briefcase className="w-8 h-8 text-green-500"/>

<span className="text-3xl font-bold">
{activeJobs}
</span>

</div>

<p className="text-gray-600 font-semibold">
Active Jobs
</p>

</div>



{/* INACTIVE JOBS */}

<div className="bg-white rounded-xl shadow-md p-6">

<div className="flex items-center justify-between mb-4">

<Briefcase className="w-8 h-8 text-gray-400"/>

<span className="text-3xl font-bold">
{inactiveJobs}
</span>

</div>

<p className="text-gray-600 font-semibold">
Inactive Jobs
</p>

</div>



{/* MATCHES */}

<div className="bg-white rounded-xl shadow-md p-6">

<div className="flex items-center justify-between mb-4">

<Users className="w-8 h-8 text-blue-500"/>

<span className="text-3xl font-bold">
{matches.length}
</span>

</div>

<p className="text-gray-600 font-semibold">
Total Matches
</p>

</div>



{/* REQUESTS */}

<div className="bg-white rounded-xl shadow-md p-6">

<div className="flex items-center justify-between mb-4">

<Clock className="w-8 h-8 text-yellow-500"/>

<span className="text-3xl font-bold">
{pendingRequests}
</span>

</div>

<p className="text-gray-600 font-semibold">
Pending Requests
</p>

</div>



{/* COMPLETED */}

<div className="bg-white rounded-xl shadow-md p-6">

<div className="flex items-center justify-between mb-4">

<CheckCircle className="w-8 h-8 text-green-500"/>

<span className="text-3xl font-bold">
{completedJobs}
</span>

</div>

<p className="text-gray-600 font-semibold">
Completed Jobs
</p>

</div>

</div>



{/* ================= QUICK ACTION ================= */}

<div className="grid md:grid-cols-2 gap-8 mb-8">


<Link to="/business/post-job">

<div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition">

<div className="flex items-center gap-4">

<div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center">

<Plus className="w-8 h-8 text-teal-600"/>

</div>

<div>

<h3 className="text-xl font-bold">
Post New Job
</h3>

<p className="text-gray-600">
Find skilled workers
</p>

</div>

</div>

</div>

</Link>



<Link to="/business/matched-workers">

<div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition">

<div className="flex items-center gap-4">

<div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">

<Users className="w-8 h-8 text-blue-600"/>

</div>

<div>

<h3 className="text-xl font-bold">
View Worker Matches
</h3>

<p className="text-gray-600">
Browse matched workers
</p>

</div>

</div>

</div>

</Link>

</div>
{/* ================= JOB LIST ================= */}

<div className="bg-white rounded-xl shadow-lg p-8 mb-8">

<h3 className="text-2xl font-bold mb-6">
Your Job Posts
</h3>

{jobs.length ?(

<div className="space-y-4">

{jobs.map((job:any)=>(

<div
key={job._id}
className="flex justify-between items-center border p-4 rounded-lg"
>

<div>

<div className="flex items-center gap-3">

<h4 className="font-bold">
{job.jobTitle}
</h4>

<span className={`px-3 py-1 text-xs rounded-full ${
job.status === "active"
? "bg-green-100 text-green-600"
: "bg-gray-200 text-gray-500"
}`}>
{job.status}
</span>

</div>

<p className="text-gray-600 text-sm">
{job.location}
</p>

</div>

<Link
to="/business/matched-workers"
className="px-4 py-2 bg-teal-500 text-white rounded-lg"
>

View Matches

</Link>

</div>

))}

</div>

):( 

<p className="text-gray-500">
No jobs posted yet
</p>

)}

</div>


{/* ================= WORKER SUGGESTIONS ================= */}

<div className="bg-white rounded-xl shadow-lg p-8 mt-8">

<h3 className="text-2xl font-bold mb-6">
Matched Worker Suggestions
</h3>

{matches.length === 0 ?(

<p className="text-gray-500">
No matched workers found
</p>

):( 

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{matches.slice(0,6).map((worker:any)=>(

<div
key={worker._id}
className="border rounded-xl p-6 hover:shadow-xl transition"
>

<div className="flex items-center gap-4 mb-4">

<div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center font-bold text-teal-600">

{worker.fullName?.charAt(0)}

</div>

<div>

<h4 className="font-bold">
{worker.fullName}
</h4>

<p className="text-sm text-gray-500">
{worker.skillCategory}
</p>

</div>

</div>

<p className="text-sm text-gray-600 mb-4">
📍 {worker.location}
</p>

<div className="flex gap-2 flex-wrap">

<Link
to={`/business/worker-profile/${worker._id}`}
className="px-3 py-2 bg-gray-200 rounded-lg text-sm"
>
View Profile
</Link>

<button
onClick={()=>startChat(worker._id,jobs[0]?._id)}
className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm"
>
Chat
</button>

<button
onClick={()=>sendRequest(worker._id,jobs[0]?._id)}
className="px-3 py-2 bg-green-500 text-white rounded-lg text-sm"
>
Hire Request
</button>

</div>

</div>

))}

</div>

)}

</div>

</div>

</div>

);
}