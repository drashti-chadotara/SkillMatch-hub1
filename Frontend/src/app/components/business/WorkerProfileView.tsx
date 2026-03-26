import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import WorkerNavbar from "./BusinessNavbar";

import {
Target,
Star,
Award,
Briefcase,
MapPin,
Phone,
Mail,
MessageSquare,
UserCheck
} from "lucide-react";

export default function WorkerProfileView(){

const { id } = useParams();

const [profile,setProfile] = useState<any>(null);
const [reviews,setReviews] = useState<any[]>([]);
const [loading,setLoading] = useState(true);
const [selectedImage,setSelectedImage] = useState<string | null>(null);

/* ================= FETCH DATA ================= */

useEffect(()=>{

if(!id) return;

const loadData = async()=>{

try{

/* WORKER PROFILE */

const p = await axios.get(
`http://localhost:5000/api/worker/${id}`
);

setProfile(p.data);


/* REVIEWS */

const r = await axios.get(
`http://localhost:5000/api/reviews/${id}`
);

setReviews(r.data.reviews || []);

}catch(err){

console.log(err);

}

setLoading(false);

};

loadData();

},[id]);


if(loading || !profile){

return(

<div className="min-h-screen flex items-center justify-center text-xl">
Loading...
</div>

);

}


const averageRating =
reviews.length>0
? reviews.reduce((sum:number,r:any)=>sum+r.rating,0)/reviews.length
: profile.rating || 0;


return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

{/* NAVBAR */}

<WorkerNavbar/>


<div className="py-8 px-4">

{/* HEADER */}

<div className="max-w-5xl mx-auto mb-8">

<Link
to="/business/matched-workers"
className="inline-flex items-center space-x-2 mb-6 text-gray-600 hover:text-gray-900"
>

<div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
<Target className="w-5 h-5"/>
</div>

<span className="font-semibold">
Back to Matches
</span>

</Link>

</div>



{/* PROFILE HEADER */}

<div className="max-w-5xl mx-auto mb-8">

<div className="bg-white rounded-2xl shadow-lg overflow-hidden">

<div className="h-32 bg-gradient-to-r from-blue-500 to-teal-500"></div>

<div className="px-8 pb-8">

<div className="flex items-end justify-between -mt-16 mb-6">

<div className="flex items-end space-x-6">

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


<div className="pb-2">

<h1 className="text-3xl font-bold text-gray-900 mb-1">
{profile.fullName}
</h1>

<p className="text-lg text-gray-600 mb-2">
{profile.skillCategory}
</p>

<div className="flex items-center space-x-4 text-sm text-gray-600">

<div className="flex items-center space-x-1">
<MapPin className="w-4 h-4"/>
<span>{profile.location}</span>
</div>

<div className="flex items-center space-x-1">

<Star className="w-4 h-4 text-yellow-400 fill-yellow-400"/>

<span className="font-semibold">
{averageRating.toFixed(1)}
</span>

<span>
({reviews.length} reviews)
</span>

</div>

</div>

</div>

</div>


{/* ACTION BUTTONS */}

<div className="flex space-x-3">

<button
className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
>

<UserCheck className="w-5 h-5"/>

<span>
Send Hire Request
</span>

</button>


<Link
to={`/chat/${profile._id}`}
className="flex items-center space-x-2 px-6 py-3 bg-blue-100 text-blue-700 font-semibold rounded-lg hover:bg-blue-200 transition-colors"
>

<MessageSquare className="w-5 h-5"/>

</Link>

</div>

</div>



{/* STATS */}

<div className="grid grid-cols-3 gap-4 mb-6">

<div className="bg-blue-50 rounded-xl p-4 text-center">

<div className="text-3xl font-bold text-blue-600 mb-1">
{profile.skillScore || 0}
</div>

<div className="text-sm text-gray-600 font-semibold">
Skill Score
</div>

</div>


<div className="bg-teal-50 rounded-xl p-4 text-center">

<div className="text-3xl font-bold text-teal-600 mb-1">
{profile.completedJobs || 0}
</div>

<div className="text-sm text-gray-600 font-semibold">
Completed Jobs
</div>

</div>


<div className="bg-yellow-50 rounded-xl p-4 text-center">

<div className="text-3xl font-bold text-yellow-600 mb-1">
{averageRating.toFixed(1)}
</div>

<div className="text-sm text-gray-600 font-semibold">
Average Rating
</div>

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

<h3 className="text-xl font-bold text-gray-900 mb-4">
Contact Information
</h3>

<div className="space-y-3">

<div className="flex items-center space-x-3 text-gray-600">
<Mail className="w-5 h-5 text-blue-500"/>
<span className="text-sm">{profile.email}</span>
</div>

<div className="flex items-center space-x-3 text-gray-600">
<Phone className="w-5 h-5 text-teal-500"/>
<span className="text-sm">{profile.phone}</span>
</div>

<div className="flex items-center space-x-3 text-gray-600">
<MapPin className="w-5 h-5 text-cyan-500"/>
<span className="text-sm">{profile.location}</span>
</div>

</div>

</div>



{/* CERTIFICATIONS */}

{/* ================= CERTIFICATES ================= */}

<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="text-xl font-bold mb-4">
Certifications
</h3>

{profile.certifications?.length ? (

profile.certifications.map((c:any,i:number)=>(

<div
key={i}
className="flex items-center gap-3 mb-3"
>

{c.image && (

<img
src={`http://localhost:5000/${c.image}`}
onClick={()=>setSelectedImage(`http://localhost:5000/${c.image}`)}
className="w-16 h-16 object-cover rounded-lg shadow cursor-pointer hover:scale-110 transition"
/>

)}

<span className="text-sm font-semibold text-gray-700">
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


{/* SKILLS */}

<div className="bg-white rounded-xl shadow-lg p-6">

<div className="flex items-center space-x-2 mb-4">

<Briefcase className="w-6 h-6 text-teal-500"/>

<h3 className="text-xl font-bold text-gray-900">
Skills
</h3>

</div>

<div className="flex flex-wrap gap-2">

{profile.skills?.map((skill:any,i:number)=>(

<span
key={i}
className="px-3 py-2 bg-teal-50 text-teal-700 rounded-lg text-sm font-semibold"
>

{skill}

</span>

))}

</div>

</div>

</div>



{/* RIGHT SIDE (REVIEWS) */}

<div className="md:col-span-2">
  {/* ================= PORTFOLIO ================= */}

<div className="bg-white rounded-xl shadow-lg p-6 mb-6">

<h3 className="text-2xl font-bold mb-4">
Portfolio
</h3>

{profile.portfolio?.length ? (

<div className="grid grid-cols-2 md:grid-cols-3 gap-4">

{profile.portfolio.map((p:any,i:number)=>(

<img
key={i}
src={`http://localhost:5000/${p}`}
onClick={()=>setSelectedImage(`http://localhost:5000/${p}`)}
className="w-full h-48 object-cover rounded-xl shadow cursor-pointer hover:scale-105 transition"
/>

))}

</div>

) : (

<p className="text-gray-400">
No work images uploaded
</p>

)}

</div>


<div className="bg-white rounded-xl shadow-lg p-6">

<h3 className="text-2xl font-bold text-gray-900 mb-6">
Reviews & Ratings
</h3>


<div className="space-y-6">

{reviews.map((review:any)=>(

<div
key={review._id}
className="border-b border-gray-200 pb-6"
>

<div className="flex items-start justify-between mb-3">

<div>

<h4 className="font-bold text-gray-900">
{review.fromId?.businessName || "Business"}
</h4>

<p className="text-sm text-gray-500">
{new Date(review.createdAt).toDateString()}
</p>

</div>

<div className="flex items-center space-x-1">

{[1,2,3,4,5].map((star)=>(

<Star
key={star}
className={`w-5 h-5 ${
star <= review.rating
? "text-yellow-400 fill-yellow-400"
: "text-gray-300"
}`}
/>

))}

</div>

</div>

<p className="text-gray-700">
{review.review}
</p>

</div>

))}

</div>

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

);
}