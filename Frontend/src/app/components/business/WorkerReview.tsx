import { useEffect, useState } from "react";
import axios from "axios";
import BusinessNavbar from "./BusinessNavbar";
import { Star, User, Calendar } from "lucide-react";

export default function BusinessReviews(){

const business =
JSON.parse(localStorage.getItem("businessData") || "{}");

const [reviews,setReviews] = useState<any[]>([]);

useEffect(()=>{

const loadReviews = async()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/reviews/${business._id}`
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

<BusinessNavbar/>

<div className="max-w-5xl mx-auto py-10 px-4">

<h1 className="text-3xl font-bold mb-8">
Business Reviews ⭐
</h1>

{/* NO REVIEWS */}
{reviews.length === 0 && (
<p className="text-gray-500">
No reviews yet
</p>
)}

<div className="space-y-6">

{reviews.map((r:any)=>(

<div
key={r._id}
className="bg-white shadow-lg rounded-xl p-6"
>

{/* ================= WORKER INFO ================= */}

<div className="flex items-center justify-between mb-3">

<div className="flex items-center gap-2">

<User className="w-5 h-5 text-blue-500"/>

<span className="font-semibold text-gray-800">
{r.fromId?.fullName || "Worker"}
</span>

</div>

<div className="flex items-center gap-2 text-gray-500 text-sm">

<Calendar className="w-4 h-4"/>

{new Date(r.createdAt).toLocaleDateString()}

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

))}

</div>

</div>

</div>

);

}