import { useEffect, useState } from "react";
import axios from "axios";
import WorkerNavbar from "./WorkerNavbar";
import { Star, Building, Mail, Phone, Calendar } from "lucide-react";

export default function WorkerReviews(){

const worker =
JSON.parse(localStorage.getItem("workerData") || "{}");

const [reviews,setReviews] = useState<any[]>([]);

useEffect(()=>{

const loadReviews = async()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/reviews/${worker._id}`
);

setReviews(res.data.reviews || []);

}catch(err){

console.log(err);

}

};

loadReviews();

},[]);

return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

<WorkerNavbar/>

<div className="max-w-5xl mx-auto py-10 px-4">

<h1 className="text-3xl font-bold mb-8">
Worker Reviews By Businesses
</h1>


{/* NO REVIEWS */}

{reviews.length === 0 && (

<p className="text-gray-500">
No reviews yet
</p>

)}


<div className="space-y-6">

{reviews.map((r:any)=>{

return(

<div
key={r._id}
className="bg-white shadow-lg rounded-xl p-6"
>


{/* ================= BUSINESS INFO ================= */}

<div className="flex items-center justify-between mb-3">

<div className="flex items-center gap-2">

<Building className="w-5 h-5 text-blue-500"/>

<span className="font-semibold text-gray-800">
{r.fromId?.businessName || "Business"}
</span>

</div>

<div className="flex items-center gap-2 text-gray-500 text-sm">

<Calendar className="w-4 h-4"/>

{new Date(r.createdAt).toLocaleDateString()}

</div>

</div>


{/* ================= CONTACT ================= */}

<div className="flex gap-6 text-sm text-gray-600 mb-3">

<div className="flex items-center gap-1">

<Mail className="w-4 h-4"/>

{r.fromId?.email}

</div>

<div className="flex items-center gap-1">

<Phone className="w-4 h-4"/>

{r.fromId?.phone}

</div>

</div>


{/* ================= RATING ================= */}

<div className="flex gap-1 mb-3">

{[1,2,3,4,5].map((s)=>(
<Star
key={s}
className={`w-5 h-5 ${
s <= r.rating
? "text-yellow-400 fill-yellow-400"
: "text-gray-300"
}`}
/>
))}

</div>


{/* ================= REVIEW TEXT ================= */}

<p className="text-gray-700">
{r.review}
</p>

</div>

);

})}

</div>

</div>

</div>

);

}