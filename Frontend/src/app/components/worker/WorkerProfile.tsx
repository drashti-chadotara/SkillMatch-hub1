import { useEffect, useState } from "react";
import WorkerNavbar from "./WorkerNavbar";
import { Link } from "react-router-dom";
import {
  Star,
  Briefcase,
  MapPin,
  Phone,
  Mail,
  Edit
} from "lucide-react";

export default function WorkerProfile(){

const [selectedImage,setSelectedImage] = useState<string | null>(null);

const workerData =
JSON.parse(localStorage.getItem("workerData") || "{}");

const workerId = workerData?._id;

const token =
localStorage.getItem("workerToken") || workerData?.token;

const [profile,setProfile] = useState<any>(null);
const [completedJobs,setCompletedJobs] = useState<any[]>([]);
const [reviews,setReviews] = useState<any[]>([]);
const [loading,setLoading] = useState(true);

/* ================= FETCH ================= */

useEffect(()=>{

const loadData = async()=>{

try{

const p = await fetch(
"http://localhost:5000/api/worker/profile",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

const profileData = await p.json();
const workerProfile = profileData.worker || profileData;

setProfile(workerProfile);

/* JOBS */
const h = await fetch(
`http://localhost:5000/api/hire/worker/${workerId}`
);

const hireData = await h.json();

const completed =
hireData.requests?.filter((r:any)=>r.status==="completed") || [];

setCompletedJobs(completed);

/* REVIEWS */
const r = await fetch(
`http://localhost:5000/api/reviews/${workerId}`
);

const reviewData = await r.json();

setReviews(
Array.isArray(reviewData)
? reviewData
: reviewData.reviews || []
);

}catch(err){
console.log(err);
}

setLoading(false);

};

if(workerId) loadData();

},[workerId,token]);

/* ================= RATING ================= */

const averageRating =
reviews.length>0
? reviews.reduce((sum:number,r:any)=>sum+r.rating,0)/reviews.length
: profile?.rating || 0;

/* ================= LOADING ================= */

if(loading || !profile){
return (
<div className="min-h-screen flex items-center justify-center text-xl">
Loading...
</div>
);
}

/* ✅ SAFE CATEGORY FIX */

const categories = Array.isArray(profile.skillCategory)
  ? profile.skillCategory
  : profile.skillCategory
    ? [profile.skillCategory]
    : [];

/* ================= UI ================= */

return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

<WorkerNavbar/>

<div className="pt-8 px-4">

<div className="max-w-5xl mx-auto mb-8">

<div className="bg-white rounded-2xl shadow-lg overflow-hidden">

<div className="h-32 bg-gradient-to-r from-blue-500 to-teal-500"></div>

<div className="px-8 pb-8">

<div className="flex items-end justify-between -mt-16 mb-6">

{/* PROFILE */}

<div className="flex items-end space-x-6">

<div className="w-32 h-32 bg-white rounded-2xl border-4 shadow flex items-center justify-center">

<div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">

<span className="text-4xl font-bold text-white">
{profile.fullName?.split(" ").map((n:any)=>n[0]).join("")}
</span>

</div>
</div>

<div>

<h1 className="text-3xl font-bold">{profile.fullName}</h1>

{/* CATEGORY CHIPS */}

<div className="flex flex-wrap gap-2 mt-2">

{categories.map((cat:any,i:number)=>(

<span
key={i}
className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold"
>
{cat}
</span>

))}

</div>

<div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
<MapPin size={16}/> {profile.location}
</div>

</div>

</div>

<Link
to="/worker/profile/edit"
className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
>
<Edit size={18}/>
Edit Profile
</Link>

</div>

{/* STATS */}

<div className="grid grid-cols-3 gap-4">

<div className="bg-blue-50 p-4 rounded-xl text-center">
<div className="text-3xl font-bold text-blue-600">
{profile.skillScore || 0}
</div>
Skill Score
</div>

<div className="bg-teal-50 p-4 rounded-xl text-center">
<div className="text-3xl font-bold text-teal-600">
{completedJobs.length}
</div>
Completed Jobs
</div>

<Link to="/worker/reviews">

<div className="bg-yellow-50 p-4 rounded-xl text-center cursor-pointer hover:shadow-lg hover:scale-105 transition">

<div className="text-3xl font-bold text-yellow-600">
{averageRating.toFixed(1)}
</div>

{/* ⭐ STARS */}

<div className="flex justify-center mt-2">
{[...Array(5)].map((_,i)=>(
<Star
key={i}
className={`w-5 h-5 ${
i < Math.round(averageRating)
? "text-yellow-400 fill-yellow-400"
: "text-gray-300"
}`}
/>
))}
</div>

{/* TEXT */}

<p className="mt-1 text-sm text-gray-600 font-semibold">
View Reviews
</p>

</div>

</Link>
</div>
</div>
</div>
</div>

{/* CONTENT */}

<div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

{/* LEFT */}

<div className="space-y-6">

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="font-bold mb-4">Contact Information</h3>

<div className="space-y-3">

<div className="flex items-center gap-2">
<Mail size={16}/> {profile.email}
</div>

<div className="flex items-center gap-2">
<Phone size={16}/> {profile.phone}
</div>

<div className="flex items-center gap-2">
<MapPin size={16}/> {profile.location}
</div>

<div className="flex items-start gap-2">
<Briefcase size={16}/>
<div className="flex flex-wrap gap-2">

{categories.map((cat:any,i:number)=>(

<span
key={i}
className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
>
{cat}
</span>

))}

</div>
</div>

</div>

</div>

{/* SKILLS */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="font-bold mb-4">Skills</h3>

{profile.skills?.length ? (
<ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
{profile.skills.map((s:any,i:number)=>(
<li key={i}>{s}</li>
))}
</ul>
) : (
<span className="text-gray-400">No skills added</span>
)}

</div>

{/* CERTIFICATIONS */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="font-bold mb-4">Certifications</h3>

{profile.certifications?.length ? (
profile.certifications.map((c:any,i:number)=>(
<div key={i} className="flex items-center gap-3 mb-3">

{c.image && (
<img
src={`http://localhost:5000/${c.image}`}
onClick={()=>setSelectedImage(`http://localhost:5000/${c.image}`)}
className="w-14 h-14 object-cover rounded cursor-pointer hover:scale-110"
/>
)}

<span>{c.title}</span>

</div>
))
) : (
<p className="text-gray-400">No certifications uploaded</p>
)}

</div>

</div>

{/* RIGHT */}

<div className="md:col-span-2">

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="text-xl font-bold mb-4">Portfolio</h3>

{profile.portfolio?.length ? (

<div className="grid grid-cols-2 md:grid-cols-3 gap-4">

{profile.portfolio.map((p:any,i:number)=>(

<img
key={i}
src={`http://localhost:5000/${p}`}
onClick={()=>setSelectedImage(`http://localhost:5000/${p}`)}
className="w-full h-32 object-cover rounded-lg shadow cursor-pointer hover:scale-105"
/>

))}

</div>

) : (
<p className="text-gray-400">No work images uploaded</p>
)}

</div>

</div>

</div>

</div>

{/* MODAL */}

{selectedImage && (
<div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">

<button
onClick={()=>setSelectedImage(null)}
className="absolute top-6 right-8 text-white text-4xl"
>
✕
</button>

<img
src={selectedImage}
className="max-h-[90%] max-w-[90%] rounded"
/>

</div>
)}

</div>
);
}