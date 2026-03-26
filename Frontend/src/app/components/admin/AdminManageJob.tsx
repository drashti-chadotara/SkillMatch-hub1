import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import { Briefcase, CheckCircle, XCircle } from "lucide-react";

export default function AdminManageJob() {

  const [tab, setTab] = useState("active");
  const [jobs,setJobs] = useState<any[]>([]);
  const [matches,setMatches] = useState<any[]>([]);

  /* ================= LOAD JOBS ================= */

  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs/");

      console.log("ALL JOBS:", res.data);

      setJobs(res.data.jobs || []);

    } catch (err) {
      console.log("JOB ERROR:", err);
    }
  };

  /* ================= LOAD MATCHES ================= */

  const loadMatches = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/hire/completed");
      setMatches(res.data || []);
    } catch (err) {
      console.log("MATCH ERROR:", err);
    }
  };

  useEffect(()=>{
    loadJobs();
    loadMatches();
  },[])

  /* ================= FILTER ================= */

  const activeJobs = jobs.filter(
    (j:any)=> (j.status || "").toLowerCase() === "active"
  );

  const inactiveJobs = jobs.filter(
    (j:any)=> (j.status || "").toLowerCase() === "inactive"
  );

  return (

    <div className="flex">

      <AdminSidebar/>

      <div className="ml-64 w-full p-10 bg-gray-50 min-h-screen">

        <h1 className="text-3xl font-bold mb-8 flex gap-2 items-center">
          <Briefcase className="text-blue-600"/> Manage Jobs
        </h1>

        {/* TABS */}
        <div className="flex gap-4 mb-8">

          <button
            onClick={()=>setTab("active")}
            className={`px-6 py-2 rounded-lg font-semibold ${
              tab==="active"
              ? "bg-blue-600 text-white"
              : "bg-white border"
            }`}
          >
            Active Jobs
          </button>

          <button
            onClick={()=>setTab("inactive")}
            className={`px-6 py-2 rounded-lg font-semibold ${
              tab==="inactive"
              ? "bg-red-600 text-white"
              : "bg-white border"
            }`}
          >
            Inactive Jobs
          </button>

          <button
            onClick={()=>setTab("completed")}
            className={`px-6 py-2 rounded-lg font-semibold ${
              tab==="completed"
              ? "bg-green-600 text-white"
              : "bg-white border"
            }`}
          >
            Completed Matches
          </button>

        </div>

        {/* ACTIVE */}
        {tab==="active" && (
          <Table data={activeJobs} color="blue" empty="No Active Jobs Available"/>
        )}

        {/* INACTIVE */}
        {tab==="inactive" && (
          <Table data={inactiveJobs} color="red" empty="No Inactive Jobs"/>
        )}

        {/* COMPLETED */}
        {tab==="completed" && (
          <CompletedTable matches={matches}/>
        )}

      </div>
    </div>
  );
}

/* ================= COMMON TABLE ================= */

const Table = ({data,color,empty}:any)=>(
  <div className="bg-white rounded-xl shadow-lg">

    <div className="p-6 border-b">
      <h2 className="text-xl font-bold capitalize">{color} Jobs</h2>
    </div>

    <table className="w-full">

      <thead className="bg-gray-100">
        <tr className="text-left">
          <th className="p-4">Job Title</th>
          <th>Category</th>
          <th>Business</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>

      {data.length === 0 ? (
        <tr>
          <td colSpan={4} className="text-center p-6 text-gray-500">
            {empty}
          </td>
        </tr>
      ) : (

        data.map((j:any,i:number)=>(
          <tr key={i} className="border-t hover:bg-gray-50">
            <td className="p-4 font-semibold">{j.jobTitle}</td>
            <td>{j.category}</td>
            <td>{j.businessName}</td>
            <td>
              <span className={`px-3 py-1 rounded-full text-sm ${
                color==="blue"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-red-100 text-red-600"
              }`}>
                {color==="blue" ? "Active" : "Inactive"}
              </span>
            </td>
          </tr>
        ))

      )}

      </tbody>
    </table>
  </div>
);

/* ================= COMPLETED ================= */

const CompletedTable = ({matches}:any)=>(
  <div className="bg-white rounded-xl shadow-lg">

    <div className="p-6 border-b flex items-center gap-2">
      <CheckCircle className="text-green-600"/>
      <h2 className="text-xl font-bold">Completed Matches</h2>
    </div>

    <table className="w-full">

      <thead className="bg-gray-100">
        <tr className="text-left">
          <th className="p-4">Worker</th>
          <th>Business</th>
          <th>Job</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>

      {matches.length === 0 ? (
        <tr>
          <td colSpan={4} className="text-center p-6 text-gray-500">
            No Completed Matches
          </td>
        </tr>
      ) : (

        matches.map((m:any,i:number)=>(
          <tr key={i} className="border-t hover:bg-gray-50">
            <td className="p-4 font-semibold">{m.workerName}</td>
            <td>{m.businessName}</td>
            <td>{m.jobTitle}</td>
            <td>
              <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                Completed
              </span>
            </td>
          </tr>
        ))

      )}

      </tbody>

    </table>
  </div>
);