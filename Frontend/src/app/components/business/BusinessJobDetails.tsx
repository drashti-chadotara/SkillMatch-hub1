
import { useNavigate } from "react-router-dom"
import BusinessNavbar from "./BusinessNavbar"

export default function BusinessJobDetails(){

const navigate = useNavigate()

const job =
JSON.parse(localStorage.getItem("selectedJob") || "{}")

return(

<>
<BusinessNavbar/>

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 p-8">

<div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

{/* HEADER */}

<div className="flex justify-between items-center mb-6">

<h1 className="text-3xl font-bold">
{job.jobTitle}
</h1>

<div className="flex gap-3">

<button
onClick={()=>navigate(-1)}
className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
>
← Back to Matches
</button>

<button
onClick={()=>{
localStorage.setItem("editJob",JSON.stringify(job))
navigate(`/business/edit-job/${job._id}`)
}}
className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
>
Edit Job
</button>

</div>

</div>


<p className="text-gray-600 mb-6 capitalize">
{job.category}
</p>


{/* BASIC DETAILS */}

<div className="grid md:grid-cols-2 gap-4 mb-6 text-gray-700">

<p><strong>Location:</strong> {job.location}</p>

<p><strong>Salary:</strong> {job.salary}</p>

<p><strong>Job Type:</strong> {job.jobType}</p>

<p><strong>Experience:</strong> {job.experience}</p>

<p><strong>Start Date:</strong> {job.startDate}</p>

</div>


{/* DESCRIPTION */}

<div className="mb-6">

<h3 className="text-xl font-semibold mb-2">
Job Description
</h3>

<p className="text-gray-700 leading-relaxed">
{job.description}
</p>

</div>


{/* REQUIREMENTS */}

<div>

<h3 className="text-xl font-semibold mb-2">
Requirements
</h3>

<p className="text-gray-700 leading-relaxed">
{job.requirements}
</p>

</div>

</div>

</div>

</>

)

}
