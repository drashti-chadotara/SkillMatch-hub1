import { useEffect, useState } from "react";
import axios from "axios";
import BusinessNavbar from "./BusinessNavbar";
import { Link } from "react-router-dom";

/* ===== TYPES ===== */

interface Worker {
  _id: string;
  fullName: string;
  skillCategory: string;
  location: string;
}

interface Job {
  _id: string;
  jobTitle: string;
}

interface RequestType {
  _id: string;
  workerId: Worker;
  jobId: Job;
  status: string;
}

export default function BusinessWorkerRequests(){

const business =
JSON.parse(localStorage.getItem("businessData") || "{}");

const [requests,setRequests] = useState<RequestType[]>([]);

/* ================= FETCH REQUESTS ================= */

const fetchRequests = async()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/hire/business/${business._id}`
);

/* show only pending requests */

const pending =
(res.data.requests || []).filter(
(r:RequestType)=>r.status==="pending"
);

setRequests(pending);

}catch(err){

console.log("Fetch request error",err);

}

};

useEffect(()=>{
fetchRequests();
},[]);


/* ================= ACCEPT / REJECT ================= */

const updateStatus = async(id:string,status:string)=>{

try{

await axios.put(
`http://localhost:5000/api/hire/update/${id}`,
{status}
);

/* remove request instantly */

setRequests(prev =>
prev.filter(r=>r._id!==id)
);

}catch(err){

console.log("Update error",err);

}

};


return(

<>
<BusinessNavbar/>

<div className="max-w-6xl mx-auto px-6 py-10">

<h1 className="text-3xl font-bold mb-8">
Worker Requests
</h1>

{requests.length===0 &&(

<div className="bg-white p-10 rounded-xl shadow text-center">
No worker requests yet
</div>

)}

<div className="space-y-6">

{requests.map((r)=>{

const worker = r.workerId;
const job = r.jobId;

return(

<div
key={r._id}
className="bg-white p-6 rounded-xl shadow flex justify-between items-center"
>

<div>

<h2 className="text-xl font-bold">
{worker.fullName}
</h2>

<p className="text-gray-600">
Skill: {worker.skillCategory}
</p>

<p className="text-gray-500">
Location: {worker.location}
</p>

<p className="mt-2">
Job: <span className="font-semibold">{job.jobTitle}</span>
</p>

{/* Status Badge */}

<span className="inline-block mt-2 px-3 py-1 text-xs bg-yellow-100 text-yellow-600 rounded-full">
Pending
</span>

</div>

<div className="flex gap-3">

<Link
to={`/business/worker-profile/${worker._id}`}
className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
>
View Profile
</Link>

<button
onClick={()=>updateStatus(r._id,"accepted")}
className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
>
Accept
</button>

<button
onClick={()=>updateStatus(r._id,"rejected")}
className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
>
Reject
</button>

</div>

</div>

)

})}

</div>

</div>

</>

);

}