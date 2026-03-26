
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

interface JobType {
  _id: string;
  jobTitle: string;
  category: string;
  location: string;
  jobType: string;
  salary: string;
  experience: string;
  description: string;
  requirements: string;
  startDate: string;
  createdAt: string;
}

export default function BusinessJobPosts() {

  const [jobs, setJobs] = useState<JobType[]>([]);
  const navigate = useNavigate();

  const business = JSON.parse(localStorage.getItem("businessData") || "{}");

  useEffect(() => {

    if (!business._id) return;

    axios
      .get(`http://localhost:5000/api/jobs/business/${business._id}`)
      .then((res) => setJobs(res.data.jobs))
      .catch((err) => console.log("Error fetching jobs:", err));

  }, []);

  return (
    <div className="p-8">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">Your Job Posts</h1>

        {/* POST NEW JOB */}

        <button
          onClick={() => {
            localStorage.removeItem("editJob");   // IMPORTANT FIX
            navigate("/business/post-job");
          }}
          className="px-6 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
        >
          Post New Job
        </button>

      </div>

      {jobs.length === 0 && (
        <p className="text-gray-600">You have not posted any jobs yet.</p>
      )}

      {jobs.map((job) => (
        <div
          key={job._id}
          className="bg-white p-6 rounded-xl shadow mb-4 hover:shadow-lg transition"
        >

          <h2 className="text-xl font-bold">{job.jobTitle}</h2>
          <p className="text-gray-600 capitalize">{job.category}</p>

          <div className="mt-2 text-gray-700">
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Salary:</strong> {job.salary}</p>
            <p><strong>Experience:</strong> {job.experience}</p>
          </div>

          <div className="flex gap-4 mt-5">

            {/* VIEW MATCHED WORKERS */}

            <button
              onClick={() => {
                localStorage.setItem("selectedJob", JSON.stringify(job));
                navigate("/business/matched-workers");
              }}
              className="px-6 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg hover:opacity-90"
            >
              View Matched Workers
            </button>

            {/* EDIT JOB */}

            <button
              onClick={() => {
                localStorage.setItem("editJob", JSON.stringify(job));
                navigate("/business/post-job");
              }}
              className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              Edit
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}
