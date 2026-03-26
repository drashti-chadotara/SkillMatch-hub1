import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
ArrowLeft,
Building,
Globe,
Mail,
Phone,
MapPin,
Briefcase,
Users,
ShieldCheck
} from "lucide-react";

import AdminSidebar from "./AdminSidebar";

interface BusinessType{
_id:string;
businessName:string;
email:string;
phone:string;
location:string;
website:string;
businessType:string;
hiringSize:string;
status:string;
createdAt:string;
}

interface JobType{
_id:string;
jobTitle:string;
location:string;
salary:string;
jobType:string;
}

export default function BusinessView(){

const {id} = useParams();

const [business,setBusiness] = useState<BusinessType | null>(null);
const [jobs,setJobs] = useState<JobType[]>([]);


/* ================= FETCH DATA ================= */

useEffect(()=>{

if(!id) return;

const loadData = async()=>{

try{

/* BUSINESS DATA */

const res = await axios.get(
`http://localhost:5000/api/business/${id}`
);

setBusiness(res.data);


/* JOBS POSTED BY BUSINESS */

const jobsRes = await axios.get(
`http://localhost:5000/api/jobs/business/${id}`
);

setJobs(jobsRes.data.jobs || []);

}catch(err){

console.log("Error fetching business:",err);

}

};

loadData();

},[id]);


if(!business){

return(
<div className="ml-64 p-10">
<p className="text-gray-600 text-lg">
Loading business details...
</p>
</div>
);

}


return(

<>
<AdminSidebar/>

<div className="ml-64 min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50 p-10">

<div className="max-w-5xl mx-auto">

{/* BACK BUTTON */}

<Link
to="/admin/manage-business"
className="inline-flex items-center space-x-2 mb-6 text-gray-700 hover:text-gray-900"
>

<ArrowLeft className="w-5 h-5"/>

<span className="font-medium">
Back to Businesses
</span>

</Link>


{/* CARD */}

<div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">


{/* HEADER */}

<div className="px-10 py-8 bg-gradient-to-r from-cyan-600 to-blue-700 text-white">

<h1 className="text-3xl font-bold">
{business.businessName}
</h1>

<p className="text-sm opacity-90 mt-1">
Business Profile Overview
</p>

</div>



{/* CONTENT */}

<div className="p-10 space-y-10">


{/* BUSINESS DETAILS */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-10">


{/* LEFT CARD */}

<div className="bg-gray-50 rounded-xl p-6 shadow">

<h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">

<Building className="text-cyan-600"/>

<span>Business Details</span>

</h2>


<div className="space-y-3">

<p>
<strong>Business Name:</strong> {business.businessName}
</p>

<p>
<strong>Business Type:</strong> {business.businessType}
</p>

<p>
<strong>Hiring Requirement:</strong> {business.hiringSize}
</p>

<p>
<strong>Status:</strong>{" "}

<span
className={`px-3 py-1 rounded-full text-sm font-semibold
${business.status === "active"
? "bg-green-100 text-green-700"
: "bg-red-100 text-red-700"
}`}
>

{business.status}

</span>

</p>

</div>

</div>



{/* CONTACT DETAILS */}

<div className="bg-gray-50 rounded-xl p-6 shadow">

<h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">

<Users className="text-cyan-600"/>

<span>Contact Details</span>

</h2>


<div className="space-y-3">

<p className="flex items-center space-x-2">

<Mail className="w-5 h-5 text-cyan-600"/>

<span>{business.email}</span>

</p>


<p className="flex items-center space-x-2">

<Phone className="w-5 h-5 text-cyan-600"/>

<span>{business.phone}</span>

</p>


<p className="flex items-center space-x-2">

<MapPin className="w-5 h-5 text-cyan-600"/>

<span>{business.location}</span>

</p>


{business.website &&(

<p className="flex items-center space-x-2">

<Globe className="w-5 h-5 text-cyan-600"/>

<a
href={business.website}
target="_blank"
className="text-blue-600 underline"
>

{business.website}

</a>

</p>

)}

</div>

</div>

</div>



{/* POSTED JOBS */}

<div className="bg-white border rounded-xl shadow p-6">

<h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">

<Briefcase className="text-cyan-600"/>

<span>Posted Jobs</span>

</h2>


{jobs.length ?(

<div className="mt-4 space-y-4">

{jobs.map((job)=>(
<div
key={job._id}
className="p-4 bg-gray-50 border rounded-lg"
>

<h3 className="font-bold text-lg">
{job.jobTitle}
</h3>

<p className="text-gray-600 text-sm">
{job.location}
</p>

<p className="text-gray-600 text-sm">
{job.salary}
</p>

</div>
))}

</div>

):(

<div className="mt-4 p-4 bg-gray-50 border rounded-lg text-gray-600">
No jobs posted yet.
</div>

)}

</div>



{/* ACCOUNT CREATED */}

<div className="bg-gray-50 rounded-xl shadow p-6 border">

<h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">

<ShieldCheck className="text-cyan-600"/>

<span>Account Created On</span>

</h2>

<p className="text-gray-700 mt-2">

{new Date(business.createdAt).toLocaleString()}

</p>

</div>

</div>

</div>

</div>

</div>

</>
);
}