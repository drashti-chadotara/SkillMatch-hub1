import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Target, Briefcase } from "lucide-react";
import BusinessNavbar from "./BusinessNavbar";

export default function PostJob() {

const navigate = useNavigate();

const [categories,setCategories] = useState<any[]>([])
const [customCategory,setCustomCategory] = useState("")

const [formData,setFormData] = useState({
jobTitle:"",
category:"",
location:"",
jobType:"",
salary:"",
experience:"",
description:"",
requirements:"",
startDate:""
})


/* ================= FETCH CATEGORIES ================= */

useEffect(()=>{

const fetchCategories = async()=>{

try{

const res = await axios.get(
"http://localhost:5000/api/categories"
)

setCategories(res.data)

}catch(err){
console.log("Category fetch error",err)
}

}

fetchCategories()

},[])


/* ================= GROUP CATEGORIES ================= */

const groupedCategories = categories.reduce((acc:any,cat:any)=>{

if(!acc[cat.group]){
acc[cat.group] = []
}

acc[cat.group].push(cat)

return acc

},{});


/* ================= NORMALIZE CATEGORY ================= */

const normalize = (str:string)=>
str.toLowerCase().replace(/\s+/g,"-").trim();


/* ================= POST JOB ================= */

const handleSubmit = async(e:any)=>{

e.preventDefault()

try{

const business =
JSON.parse(localStorage.getItem("businessData") || "{}")

if(!business._id){
alert("Business not logged in")
return
}

let finalCategory = normalize(formData.category)

/* IF OTHER CATEGORY */

if(formData.category === "other" && customCategory){

finalCategory = normalize(customCategory)

await axios.post(
"http://localhost:5000/api/categories",
{
name:customCategory,
group:"Custom"
}
)

}

await axios.post(
"http://localhost:5000/api/jobs/post-job",
{
...formData,
category:finalCategory,
businessId:business._id
}
)

alert("Job posted successfully!")

navigate("/business/job-posts")

}catch(err:any){

console.log(err.response?.data || err)

alert(
err.response?.data?.message || "Failed to post job"
)

}

}


return(

<>

<BusinessNavbar/>

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 px-4 pt-8 pb-12">

<div className="max-w-4xl mx-auto mb-8">

<Link
to="/business/dashboard"
className="inline-flex items-center space-x-2 mb-6 text-gray-600 hover:text-gray-900"
>

<div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
<Target className="w-5 h-5"/>
</div>

<span className="font-semibold">
Back to Dashboard
</span>

</Link>

<div className="bg-white rounded-xl shadow-lg p-6">

<div className="flex items-center space-x-4">

<div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
<Briefcase className="w-8 h-8 text-white"/>
</div>

<div>
<h1 className="text-3xl font-bold text-gray-900">
Post a New Job
</h1>

<p className="text-gray-600">
Fill in the details to find the perfect match
</p>
</div>

</div>

</div>

</div>


<div className="max-w-4xl mx-auto">

<form
onSubmit={handleSubmit}
className="bg-white rounded-xl shadow-lg p-8 space-y-6"
>

{/* Job Title */}

<div>

<label className="block font-semibold mb-2">
Job Title *
</label>

<input
type="text"
value={formData.jobTitle}
onChange={(e)=>
setFormData({...formData,jobTitle:e.target.value})
}
className="w-full px-4 py-3 border rounded-lg"
required
/>

</div>


{/* CATEGORY + LOCATION */}

<div className="grid grid-cols-2 gap-6">

<div>

<label className="block font-semibold mb-2">
Category *
</label>

<select
value={formData.category}
onChange={(e)=>setFormData({...formData,category:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
>

<option value="">Select a category</option>

{Object.keys(groupedCategories).map((group)=>(

<optgroup label={group} key={group}>

{groupedCategories[group].map((cat:any)=>(
<option key={cat._id} value={cat.name}>
{cat.name}
</option>
))}

</optgroup>

))}

<option value="other">Other</option>

</select>


{/* OTHER CATEGORY INPUT */}

{formData.category === "other" &&(

<input
type="text"
placeholder="Enter new category"
value={customCategory}
onChange={(e)=>setCustomCategory(e.target.value)}
className="w-full px-4 py-3 border rounded-lg mt-3"
/>

)}

</div>


{/* LOCATION */}

<div>

<label className="block font-semibold mb-2">
Location *
</label>

<input
type="text"
value={formData.location}
onChange={(e)=>setFormData({...formData,location:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
/>

</div>

</div>


{/* START DATE */}

<div>

<label className="block font-semibold mb-2">
Start Date *
</label>

<input
type="date"
value={formData.startDate}
onChange={(e)=>setFormData({...formData,startDate:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
/>

</div>


{/* JOB TYPE + SALARY */}

<div className="grid grid-cols-2 gap-6">

<div>

<label className="block font-semibold mb-2">
Job Type *
</label>

<select
value={formData.jobType}
onChange={(e)=>setFormData({...formData,jobType:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
>

<option value="">Select job type</option>
<option value="full-time">Full-time</option>
<option value="part-time">Part-time</option>
<option value="contract">Contract</option>
<option value="temporary">Temporary</option>

</select>

</div>

<div>

<label className="block font-semibold mb-2">
Salary *
</label>

<input
type="text"
value={formData.salary}
onChange={(e)=>setFormData({...formData,salary:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
/>

</div>

</div>


{/* EXPERIENCE */}

<div>

<label className="block font-semibold mb-2">
Experience *
</label>

<select
value={formData.experience}
onChange={(e)=>setFormData({...formData,experience:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
>

<option value="">Select experience</option>
<option value="entry">0–2 Years</option>
<option value="mid">2–5 Years</option>
<option value="senior">5+ Years</option>

</select>

</div>


{/* DESCRIPTION */}

<div>

<label className="block font-semibold mb-2">
Job Description *
</label>

<textarea
rows={5}
value={formData.description}
onChange={(e)=>setFormData({...formData,description:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
/>

</div>


{/* REQUIREMENTS */}

<div>

<label className="block font-semibold mb-2">
Requirements *
</label>

<textarea
rows={4}
value={formData.requirements}
onChange={(e)=>setFormData({...formData,requirements:e.target.value})}
className="w-full px-4 py-3 border rounded-lg"
required
/>

</div>


{/* BUTTONS */}

<div className="flex gap-4">

<button
type="submit"
className="flex-1 bg-teal-500 text-white py-3 rounded-lg"
>
Post Job
</button>

<button
type="button"
onClick={()=>navigate("/business/dashboard")}
className="px-8 py-3 bg-gray-200 rounded-lg"
>
Cancel
</button>

</div>

</form>

</div>

</div>

</>

)

}
