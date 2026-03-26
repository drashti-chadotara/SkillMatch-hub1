import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

import {
  Star,
  Briefcase,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

export default function WorkerView(){

const { id: workerId } = useParams();

const [selectedImage,setSelectedImage] = useState<string | null>(null);

const [profile,setProfile] = useState<any>(null);
const [completedJobs,setCompletedJobs] = useState<any[]>([]);
const [reviews,setReviews] = useState<any[]>([]);
const [loading,setLoading] = useState(true);


/* ================= FETCH DATA ================= */

useEffect(()=>{

if(!workerId) return;

const loadData = async()=>{

try{

/* PROFILE */

const p = await fetch(
`http://localhost:5000/api/worker/${workerId}`
);

const profileData = await p.json();

setProfile(profileData);


/* COMPLETED JOBS */

const h = await fetch(
`http://localhost:5000/api/hire/worker/${workerId}`
);

const hireData = await h.json();

const completed =
hireData.requests?.filter(
(r:any)=>r.status==="completed"
) || [];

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

console.log("Profile Load Error:",err);

}

setLoading(false);

};

loadData();

},[workerId]);


/* ================= RATING ================= */

const averageRating =
reviews.length>0
? reviews.reduce(
(sum:number,r:any)=>sum+r.rating,
0
)/reviews.length
: profile?.rating || 0;


/* ================= STAR RENDER ================= */

const renderStars=(rating:number)=>{

return [...Array(5)].map((_,i)=>(

<Star
key={i}
className={`w-4 h-4 ${
i < Math.round(rating)
? "text-yellow-400 fill-yellow-400"
: "text-gray-300"
}`}
/>

));

};


/* ================= LOADING ================= */

if(loading || !profile){

return(

<div className="ml-64 mt-20 text-xl">
Loading...
</div>

);

}


/* ================= UI ================= */

return(

<div className="flex">

<AdminSidebar/>

<div className="flex-1 ml-64 min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

<div className="p-8">

{/* HEADER */}

<div className="max-w-5xl mx-auto mb-8">

<div className="bg-white rounded-2xl shadow-lg overflow-hidden">

<div className="h-32 bg-gradient-to-r from-blue-500 to-teal-500"></div>

<div className="px-8 pb-8">

<div className="flex items-end space-x-6 -mt-16">

<div className="w-32 h-32 bg-white rounded-2xl border-4 border-white shadow-lg flex items-center justify-center">

<div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">

<span className="text-4xl font-bold text-white">

{profile.fullName
?.split(" ")
.map((n:any)=>n[0])
.join("")}

</span>

</div>

</div>

<div>

<h1 className="text-3xl font-bold">
{profile.fullName}
</h1>

<p className="text-gray-600">
{profile.skillCategory}
</p>

<div className="flex items-center gap-2 text-sm text-gray-600">

<MapPin className="w-4 h-4"/>
{profile.location}

</div>

</div>

</div>


{/* STATS */}

<div className="grid grid-cols-3 gap-4 mt-6">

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


<div className="bg-yellow-50 p-4 rounded-xl text-center">

<div className="text-3xl font-bold text-yellow-600">
{averageRating.toFixed(1)}
</div>

<div className="flex justify-center mt-1">
{renderStars(averageRating)}
</div>

Rating

</div>

</div>

</div>

</div>

</div>


{/* CONTENT */}

<div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">


{/* LEFT SIDE */}

<div className="space-y-6">


{/* CONTACT */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="font-bold mb-4">
Contact Information
</h3>

<div className="space-y-3">

<div className="flex items-center gap-2">
<Mail size={16}/>
{profile.email}
</div>

<div className="flex items-center gap-2">
<Phone size={16}/>
{profile.phone}
</div>

<div className="flex items-center gap-2">
<MapPin size={16}/>
{profile.location}
</div>

<div className="flex items-center gap-2">
<Briefcase size={16}/>
{profile.skillCategory}
</div>

</div>

</div>


{/* SKILLS */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="font-bold mb-4">
Skills
</h3>

{profile.skills?.length ? (

<ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">

{profile.skills.map((s:any,i:number)=>(
<li key={i}>{s}</li>
))}

</ul>

) : (

<span className="text-gray-400">
No skills added
</span>

)}

</div>


{/* CERTIFICATIONS */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="font-bold mb-4">
Certifications
</h3>

{profile.certifications?.length ? (

profile.certifications.map((c:any,i:number)=>(

<div key={i} className="flex items-center gap-3 mb-3">

{c.image && (

<img
src={`http://localhost:5000/${c.image}`}
onClick={()=>setSelectedImage(`http://localhost:5000/${c.image}`)}
className="w-14 h-14 object-cover rounded cursor-pointer hover:scale-110 transition"
/>

)}

<span className="text-gray-700">
{c.title}
</span>

</div>

))

) : (

<p className="text-gray-400">
No certifications uploaded
</p>

)}

</div>

</div>


{/* RIGHT SIDE */}

<div className="md:col-span-2 space-y-6">


{/* PORTFOLIO */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="text-xl font-bold mb-4">
Portfolio
</h3>

{profile.portfolio?.length ? (

<div className="grid grid-cols-2 md:grid-cols-3 gap-5">

{profile.portfolio.map((p:any,i:number)=>(

<img
key={i}
src={`http://localhost:5000/${p}`}
onClick={()=>setSelectedImage(`http://localhost:5000/${p}`)}
className="w-full h-48 object-cover rounded-xl shadow-md cursor-pointer hover:scale-105 transition"
/>

))}

</div>

) : (

<p className="text-gray-400">
No work images uploaded
</p>

)}

</div>

</div>

</div>

</div>


{/* IMAGE MODAL */}

{selectedImage && (

<div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">

<button
onClick={()=>setSelectedImage(null)}
className="absolute top-6 right-8 text-white text-4xl font-bold hover:text-red-400"
>
✕
</button>

<img
src={selectedImage}
className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
/>

</div>

)}

</div>

</div>

);

}