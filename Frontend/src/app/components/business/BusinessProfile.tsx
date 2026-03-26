import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import {
  Building,
  Mail,
  Briefcase,
  ShieldCheck,
  Edit
} from "lucide-react";

import BusinessNavbar from "./BusinessNavbar";

export default function BusinessProfile() {

  const businessData = JSON.parse(localStorage.getItem("businessData") || "{}");
const [image, setImage] = useState("");
  const [business, setBusiness] = useState<any>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    if (!businessData?._id) return;

    const loadData = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/business/${businessData._id}`
      );

      const jobsRes = await axios.get(
        `http://localhost:5000/api/jobs/business/${businessData._id}`
      );

      setBusiness(res.data);
      setForm(res.data);
      setJobs(jobsRes.data.jobs || []);
    };

    loadData();
  }, []);

const handleImageUpload = (e:any) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setImage(reader.result as string);
    setForm({ ...form, profilePic: reader.result });
  };

  reader.readAsDataURL(file);
};

  const handleUpdate = async () => {
    await axios.put(
      `http://localhost:5000/api/business/${businessData._id}`,
      form
    );

    setEditMode(false);
    alert("Profile Updated ✅");
  };

  if (!business) return <p className="p-10">Loading...</p>;

  return (
    <>
      <BusinessNavbar />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen pt-24 bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50 p-10"
      >

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden"
        >

          {/* HEADER */}
        <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
  className="px-10 py-8 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 text-white flex justify-between items-center"
>

  {/* LEFT SIDE */}
  <div className="flex items-center space-x-5">

    <div className="relative group">

      <motion.img
        whileHover={{ scale: 1.1 }}
        src={
          image ||
          form.profilePic ||
          "https://via.placeholder.com/80"
        }
        className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
      />

      {/* CAMERA ICON */}
      {editMode && (
        <>
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <span className="text-white text-lg">📷</span>
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </>
      )}

    </div>

    <div>
      <h1 className="text-3xl font-bold">
        {business.businessName}
      </h1>
      <p className="text-sm opacity-90">
        Business Profile Overview
      </p>
    </div>

  </div>

  {/* RIGHT SIDE BUTTON */}
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.9 }}
    onClick={() => setEditMode(!editMode)}
    className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold"
  >
    {editMode ? "Cancel" : "Edit"}
  </motion.button>

</motion.div>
          {/* CONTENT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="p-10 space-y-10"
          >

            {/* DETAILS */}
            <div className="grid md:grid-cols-2 gap-10">

              {/* BUSINESS DETAILS */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-gray-50 rounded-xl p-6 shadow"
              >

                <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <Building className="text-cyan-600" />
                  <span>Business Details</span>
                </h2>

                <div className="space-y-3">

                  <input
                    disabled={!editMode}
                    value={form.businessName}
                    onChange={(e)=>setForm({...form,businessName:e.target.value})}
                    className="w-full border p-2 rounded"
                  />

                  <input
                    disabled={!editMode}
                    value={form.businessType}
                    onChange={(e)=>setForm({...form,businessType:e.target.value})}
                    className="w-full border p-2 rounded"
                  />

                  <input
                    disabled={!editMode}
                    value={form.hiringSize}
                    onChange={(e)=>setForm({...form,hiringSize:e.target.value})}
                    className="w-full border p-2 rounded"
                  />

                  <p>
                    Status:
                    <span className="ml-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      {business.status}
                    </span>
                  </p>

                </div>

              </motion.div>

              {/* CONTACT */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-gray-50 rounded-xl p-6 shadow"
              >

                <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <Mail className="text-cyan-600" />
                  <span>Contact Details</span>
                </h2>

                <div className="space-y-3">

                  <p>{business.email}</p>

                  <input
                    disabled={!editMode}
                    value={form.phone}
                    onChange={(e)=>setForm({...form,phone:e.target.value})}
                    className="w-full border p-2 rounded"
                  />

                  <input
                    disabled={!editMode}
                    value={form.location}
                    onChange={(e)=>setForm({...form,location:e.target.value})}
                    className="w-full border p-2 rounded"
                  />

                  <input
                    disabled={!editMode}
                    value={form.website}
                    onChange={(e)=>setForm({...form,website:e.target.value})}
                    className="w-full border p-2 rounded"
                  />

                </div>

              </motion.div>

            </div>

            {/* JOBS */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-white border rounded-xl shadow p-6"
            >

              <h2 className="text-xl font-bold flex items-center space-x-2">
                <Briefcase className="text-cyan-600"/>
                <span>Posted Jobs</span>
              </h2>

              {jobs.length ? (
                <div className="mt-4 space-y-4">

                  {jobs.map((job) => (
                    <motion.div
                      key={job._id}
                      whileHover={{ scale: 1.03, y: -5 }}
                      className="p-4 bg-gray-50 border rounded-lg cursor-pointer"
                    >
                      <h3 className="font-bold">{job.jobTitle}</h3>
                      <p className="text-sm text-gray-600">{job.location}</p>
                      <p className="text-sm text-gray-600">{job.salary}</p>
                    </motion.div>
                  ))}

                </div>
              ) : (
                <p className="mt-4 text-gray-500">No jobs posted</p>
              )}

            </motion.div>

            {/* DATE */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-gray-50 rounded-xl shadow p-6 border"
            >

              <h2 className="text-xl font-bold flex items-center space-x-2">
                <ShieldCheck className="text-cyan-600"/>
                <span>Account Created On</span>
              </h2>

              <p className="mt-2">
                {new Date(business.createdAt).toLocaleString()}
              </p>

            </motion.div>

            {/* SAVE */}
            {editMode && (
              <motion.button
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                onClick={handleUpdate}
                className="w-full bg-green-500 text-white py-3 rounded-xl"
              >
                Save Changes
              </motion.button>
            )}

          </motion.div>

        </motion.div>

      </motion.div>
    </>
  );
}