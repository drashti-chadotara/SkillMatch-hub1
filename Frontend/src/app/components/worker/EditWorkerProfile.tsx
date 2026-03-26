import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import WorkerNavbar from "./WorkerNavbar";

export default function EditWorkerProfile(){

const navigate = useNavigate();

const workerData =
JSON.parse(localStorage.getItem("workerData") || "{}");

const token =
localStorage.getItem("workerToken") || workerData?.token;

/* STATES */

const [existingPortfolio,setExistingPortfolio] = useState<string[]>([]);
const [newPortfolioPreview,setNewPortfolioPreview] = useState<string[]>([]);

const [existingCerts,setExistingCerts] = useState<any[]>([]);
const [certTitle,setCertTitle] = useState("");
const [newCertPreview,setNewCertPreview] = useState<string[]>([]);

const [form,setForm] = useState<any>({
fullName:"",
email:"",
phone:"",
location:"",
skillCategory:"",   // ✅ SINGLE CATEGORY
status:"active",
skills:[]
});

const [loading,setLoading] = useState(true);
const [message,setMessage] = useState("");

/* ================= FETCH ================= */

useEffect(()=>{

const loadData = async()=>{

try{

const res = await fetch(
"http://localhost:5000/api/worker/profile",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

const data = await res.json();
const worker = data.worker || data;

setExistingPortfolio(worker.portfolio || []);
setExistingCerts(worker.certifications || []);

setForm({
fullName: worker.fullName || "",
email: worker.email || "",
phone: worker.phone || "",
location: worker.location || "",
skillCategory: worker.skillCategory || "",  // ✅ FIX
status: worker.status || "active",
skills: worker.skills || []
});

}catch(err){
console.log(err);
}

setLoading(false);
};

loadData();

},[token]);

/* ================= PREVIEW ================= */

const handlePortfolioPreview = (e:any)=>{
const files = Array.from(e.target.files);
const previews = files.map((file:any)=>URL.createObjectURL(file));
setNewPortfolioPreview(previews);
};

const handleCertPreview = (e:any)=>{
const files = Array.from(e.target.files);
const previews = files.map((file:any)=>URL.createObjectURL(file));
setNewCertPreview(previews);
};

/* ================= DELETE ================= */

const deletePortfolioImage=(index:number)=>{
setExistingPortfolio(existingPortfolio.filter((_,i)=>i!==index));
};

const deleteCert = (index:number)=>{
setExistingCerts(existingCerts.filter((_,i)=>i!==index));
};

/* ================= SAVE ================= */

const saveProfile = async()=>{

try{

const formData = new FormData();

formData.append("fullName",form.fullName);
formData.append("email",form.email);
formData.append("phone",form.phone);
formData.append("location",form.location);

// ✅ SINGLE CATEGORY
formData.append("skillCategory", form.skillCategory);

formData.append("status",form.status);

formData.append(
"skills",
form.skills.join(",")
);

// existing certs
formData.append(
"existingCertifications",
JSON.stringify(existingCerts)
);

// new cert
if(certTitle){
formData.append(
"certifications",
JSON.stringify([{ title:certTitle }])
);
}

formData.append(
"existingPortfolio",
JSON.stringify(existingPortfolio)
);

// files
const certFiles =
(document.getElementById("certImages") as any)?.files;

if(certFiles){
for(let i=0;i<certFiles.length;i++){
formData.append("certImages",certFiles[i]);
}
}

const portFiles =
(document.getElementById("portfolioImages") as any)?.files;

if(portFiles){
for(let i=0;i<portFiles.length;i++){
formData.append("portfolioImages",portFiles[i]);
}
}

const res = await fetch(
"http://localhost:5000/api/worker/profile",
{
method:"PUT",
body:formData,
headers:{ Authorization:`Bearer ${token}` }
}
);

const data = await res.json();

if(res.ok){
setMessage("✅ Profile updated successfully");
setTimeout(()=>navigate("/worker/profile"),1500);
}else{
setMessage("❌ "+data.message);
}

}catch{
setMessage("❌ Server error");
}

};

if(loading){
return <div className="text-center mt-20 text-xl">Loading...</div>;
}

/* ================= UI ================= */

return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50">

<WorkerNavbar/>

<div className="max-w-5xl mx-auto mt-10 bg-white p-8 rounded-3xl shadow-2xl">

<h2 className="text-3xl font-bold text-center mb-6">
Edit Profile ✨
</h2>

{message && (
<div className="mb-4 p-3 rounded bg-green-100 text-green-700">
{message}
</div>
)}

{/* BASIC */}

<div className="grid md:grid-cols-2 gap-4">

<input value={form.fullName}
onChange={(e)=>setForm({...form,fullName:e.target.value})}
className="p-3 border rounded-xl"/>

<input value={form.email}
onChange={(e)=>setForm({...form,email:e.target.value})}
className="p-3 border rounded-xl"/>

<input value={form.phone}
onChange={(e)=>setForm({...form,phone:e.target.value})}
className="p-3 border rounded-xl"/>

<input value={form.location}
onChange={(e)=>setForm({...form,location:e.target.value})}
className="p-3 border rounded-xl"/>

</div>

{/* ✅ CATEGORY INPUT */}

<input
value={form.skillCategory}
onChange={(e)=>setForm({...form,skillCategory:e.target.value})}
placeholder="Enter category (e.g. painter)"
className="p-3 border rounded-xl w-full mt-6"
/>

{/* SKILLS */}

<textarea value={form.skills.join(",")}
onChange={(e)=>setForm({...form,skills:e.target.value.split(",")})}
className="w-full p-3 border rounded-xl mt-6"/>

{/* CERTIFICATES */}

<div className="mt-6">

<h3 className="font-semibold mb-3 text-lg">Certificates</h3>

<div className="grid grid-cols-2 md:grid-cols-3 gap-4">

{existingCerts.map((c:any,i:number)=>(

<div key={i} className="relative group bg-white border rounded-xl p-2 shadow">

{c.image && (
<img
src={`http://localhost:5000/${c.image}`}
className="h-32 w-full object-contain bg-gray-100 rounded"
/>
)}

<button
onClick={()=>deleteCert(i)}
className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs"
>
✕
</button>

<p className="text-xs text-center mt-2">{c.title}</p>

</div>

))}

{newCertPreview.map((img,i)=>(

<div key={i} className="bg-white border rounded-xl p-2">

<img src={img} className="h-32 w-full object-contain"/>

</div>

))}

</div>

<input
placeholder="Certificate Title"
value={certTitle}
onChange={(e)=>setCertTitle(e.target.value)}
className="w-full p-3 border rounded-xl mt-4"
/>

<input id="certImages" type="file" onChange={handleCertPreview} />

</div>

{/* PORTFOLIO */}

<div className="mt-6">

<h3 className="font-semibold mb-3 text-lg">Portfolio</h3>

<div className="grid grid-cols-2 md:grid-cols-3 gap-4">

{existingPortfolio.map((img,i)=>(

<div key={i} className="relative">

<img
src={`http://localhost:5000/${img}`}
className="h-32 w-full object-cover rounded"
/>

<button
onClick={()=>deletePortfolioImage(i)}
className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs"
>
✕
</button>

</div>

))}

{newPortfolioPreview.map((img,i)=>(

<div key={i}>

<img src={img} className="h-32 w-full object-cover"/>

</div>

))}

</div>

<input
id="portfolioImages"
type="file"
multiple
onChange={handlePortfolioPreview}
/>

</div>

{/* SAVE */}

<button onClick={saveProfile}
className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl">
Save Changes 🚀
</button>

</div>

</div>

);
}