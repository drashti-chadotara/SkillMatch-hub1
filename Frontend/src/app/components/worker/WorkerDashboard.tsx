import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Award, Briefcase, Star, User, Edit } from "lucide-react";
import WorkerNavbar from "./WorkerNavbar";

export default function WorkerDashboard(){

const worker =
JSON.parse(localStorage.getItem("workerData") || "{}");

const workerId = worker?._id;

const [workerData,setWorkerData] = useState<any>(null);
const [completedJobs,setCompletedJobs] = useState(0);
const [reviewsCount,setReviewsCount] = useState(0);

/* ================= FETCH DATA ================= */

useEffect(()=>{

if(!workerId) return;

const loadData = async()=>{

try{

/* WORKER PROFILE */

const workerRes = await axios.get(
`http://localhost:5000/api/worker/${workerId}`
);

setWorkerData(workerRes.data);


/* COMPLETED JOBS */

const hireRes = await axios.get(
`http://localhost:5000/api/hire/worker/${workerId}`
);

const completed =
hireRes.data.requests?.filter(
(r:any)=>r.status==="completed"
) || [];

setCompletedJobs(completed.length);


/* REVIEWS */

const reviewRes = await axios.get(
`http://localhost:5000/api/reviews/${workerId}`
);

setReviewsCount(reviewRes.data.reviews?.length || 0);

}catch(err){

console.log(err);

}

};

loadData();

},[workerId]);


/* LOADING */

if(!workerData){

return(
<div className="text-center mt-20 text-xl font-semibold">
Loading...
</div>
);

}

return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

<WorkerNavbar/>

<div className="max-w-7xl mx-auto px-4 py-8">


{/* ================= WELCOME CARD ================= */}

<div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl shadow-lg p-8 text-white mb-8">

<div className="flex items-center justify-between">

<div>

<h2 className="text-3xl font-bold mb-2">
Welcome back, {workerData.fullName}
</h2>

<div className="flex flex-wrap gap-2 mt-2">

<span className="text-blue-100 mr-2">Category:</span>

{Array.isArray(workerData.skillCategory)
  ? workerData.skillCategory.map((cat:any,i:number)=>(
    <span
      key={i}
      className="bg-white/20 text-white px-3 py-1 rounded-full text-xs backdrop-blur"
    >
      {cat}
    </span>
  ))
  : (
    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs">
      {workerData.skillCategory}
    </span>
  )
}

</div>

</div>

<div className="text-center">

<div className="text-5xl font-bold mb-1">
{workerData.skillScore || 0}
</div>

<div className="text-sm text-blue-100">
Skill Score
</div>

</div>

</div>

</div>


{/* ================= STATS CARDS ================= */}

<div className="grid md:grid-cols-4 gap-6 mb-8">


{/* SKILL TEST */}

<Link to="/worker/skill-test">

<div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

<div className="flex items-center justify-between mb-2">

<Award className="w-8 h-8 text-blue-500"/>

<span className="text-3xl font-bold text-gray-900">
{workerData.bestScore || 0}
</span>

</div>

<p className="text-gray-600 font-semibold">
Best Test Score
</p>

</div>

</Link>


{/* COMPLETED JOBS */}

<Link to="/worker/job-matches">

<div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

<div className="flex items-center justify-between mb-2">

<Briefcase className="w-8 h-8 text-teal-500"/>

<span className="text-3xl font-bold text-gray-900">
{completedJobs}
</span>

</div>

<p className="text-gray-600 font-semibold">
Completed Jobs
</p>

</div>

</Link>


{/* REVIEWS */}

<Link to="/worker/reviews">

<div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

<div className="flex items-center justify-between mb-2">

<User className="w-8 h-8 text-cyan-500"/>

<span className="text-3xl font-bold text-gray-900">
{reviewsCount}
</span>

</div>

<p className="text-gray-600 font-semibold">
Reviews
</p>

</div>

</Link>


{/* RATING */}

<Link to="/worker/reviews">

<div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

<div className="flex items-center justify-between mb-2">

<Star className="w-8 h-8 text-yellow-500"/>

<span className="text-3xl font-bold text-gray-900">
{workerData.rating || 0}
</span>

</div>

<p className="text-gray-600 font-semibold">
Worker Rating
</p>

</div>

</Link>

</div>


{/* ================= QUICK ACTIONS ================= */}

<div className="grid md:grid-cols-2 gap-8 mb-8">


{/* TAKE SKILL TEST */}

<Link to="/worker/skill-test" className="group">

<div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-8 border-2 border-transparent hover:border-blue-500">

<div className="flex items-center space-x-4 mb-4">

<div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition">

<Award className="w-8 h-8 text-blue-600 group-hover:text-white"/>

</div>

<div>

<h3 className="text-xl font-bold text-gray-900">
Take Skill Test
</h3>

<p className="text-gray-600">
Improve your skill score
</p>

</div>

</div>

<p className="text-gray-600 mb-4">
Give skill tests to improve your job match chances.
</p>

<div className="text-blue-600 font-semibold group-hover:translate-x-2 transition inline-flex">
Start Test →
</div>

</div>

</Link>


{/* JOB MATCHES */}

<Link to="/worker/job-matches" className="group">

<div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-8 border-2 border-transparent hover:border-teal-500">

<div className="flex items-center space-x-4 mb-4">

<div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center group-hover:bg-teal-500 transition">

<Briefcase className="w-8 h-8 text-teal-600 group-hover:text-white"/>

</div>

<div>

<h3 className="text-xl font-bold text-gray-900">
View Job Matches
</h3>

<p className="text-gray-600">
Browse jobs that match your skill category
</p>

</div>

</div>

<p className="text-gray-600 mb-4">
Find jobs suited to your expertise.
</p>

<div className="text-teal-600 font-semibold group-hover:translate-x-2 transition inline-flex">
View Matches →
</div>

</div>

</Link>

</div>


{/* ================= PROFILE SUMMARY ================= */}

<div className="bg-white rounded-xl shadow-lg p-8">

<div className="flex items-center justify-between mb-6">

<h3 className="text-2xl font-bold text-gray-900">
Your Profile
</h3>

<Link
to="/worker/profile"
className="flex items-center text-blue-600 font-semibold hover:text-blue-700"
>

<Edit className="w-5 h-5"/>
<span className="ml-1">Edit Profile</span>

</Link>

</div>


<div className="grid md:grid-cols-2 gap-6">


{/* PERSONAL INFO */}

<div>

<h4 className="font-semibold text-gray-700 mb-2">
Personal Information
</h4>

<p className="text-gray-600">
<strong>Name:</strong> {workerData.fullName}
</p>

<p className="text-gray-600">
<strong>Email:</strong> {workerData.email}
</p>

<p className="text-gray-600">
<strong>Phone:</strong> {workerData.phone}
</p>

<div className="text-gray-600">
<strong>Category:</strong>

<div className="flex flex-wrap gap-2 mt-1">

{Array.isArray(workerData.skillCategory)
  ? workerData.skillCategory.map((cat:any,i:number)=>(
    <span
      key={i}
      className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
    >
      {cat}
    </span>
  ))
  : (
    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
      {workerData.skillCategory}
    </span>
  )
}

</div>

</div>

</div>


{/* PERFORMANCE */}

<div>

<h4 className="font-semibold text-gray-700 mb-2">
Performance Metrics
</h4>


<div className="mb-3">

<div className="flex justify-between text-sm mb-1">

<span className="text-gray-600">
Skill Score
</span>

<span className="font-bold">
{workerData.skillScore}/10
</span>

</div>

<div className="w-full bg-gray-200 rounded-full h-2">

<div
className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full"
style={{width:`${(workerData.skillScore || 0)*10}%`}}
></div>

</div>

</div>


<div className="flex items-center space-x-2 mt-4">

{[1,2,3,4,5].map((star)=>(

<Star
key={star}
className={`w-5 h-5 ${
star <= Math.floor(workerData.rating || 0)
? "text-yellow-400 fill-yellow-400"
: "text-gray-300"
}`}
/>

))}

<span className="text-gray-600">
({reviewsCount} reviews)
</span>

</div>

</div>

</div>

</div>

</div>

</div>

);

}