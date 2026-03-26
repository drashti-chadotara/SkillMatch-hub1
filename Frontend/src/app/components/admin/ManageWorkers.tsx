import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Target,
  Search,
  Eye,
  Ban,
  CheckCircle
} from "lucide-react";

import AdminSidebar from "./AdminSidebar";

interface WorkerType {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  skillCategory: string;
  status: string;
}

export default function ManageWorkers() {

  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [workers, setWorkers] = useState<WorkerType[]>([]);
  const [loading,setLoading] = useState(true);

  /* ================= FETCH WORKERS ================= */

  const fetchWorkers = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/worker/all"
      );

      setWorkers(res.data);

    } catch (err) {

      console.log("Error fetching workers:", err);

    }

    setLoading(false);
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  /* ================= BLOCK WORKER ================= */

  const handleBlock = async (id: string) => {

    if(!window.confirm("Block this worker?")) return;

    try {

      await axios.put(
        `http://localhost:5000/api/worker/block/${id}`
      );

      fetchWorkers();

    } catch (err) {

      console.log("Block error:", err);

    }
  };

  /* ================= UNBLOCK WORKER ================= */

  const handleUnblock = async (id: string) => {

    if(!window.confirm("Unblock this worker?")) return;

    try {

      await axios.put(
        `http://localhost:5000/api/worker/unblock/${id}`
      );

      fetchWorkers();

    } catch (err) {

      console.log("Unblock error:", err);

    }
  };

  /* ================= SEARCH FILTER ================= */

  const filteredWorkers = workers.filter((w) =>
    w.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <AdminSidebar />

      <div className="ml-64 min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 py-10 px-4">

        <div className="max-w-7xl mx-auto">

          {/* BACK BUTTON */}

          <Link
            to="/admin/dashboard"
            className="inline-flex items-center space-x-2 mb-6 text-gray-600 hover:text-gray-900"
          >

            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
              <Target className="w-5 h-5" />
            </div>

            <span className="font-semibold">
              Back to Dashboard
            </span>

          </Link>

          {/* MAIN CARD */}

          <div className="bg-white rounded-2xl shadow-xl p-8">

            {/* HEADER */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">

              <h1 className="text-3xl font-bold text-gray-900">
                Manage Workers
              </h1>

              {/* SEARCH */}

              <div className="relative w-full md:w-auto">

                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e)=>setSearchTerm(e.target.value)}
                  className="pl-11 pr-4 py-2 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500"
                  placeholder="Search workers..."
                />

              </div>

            </div>

            {/* TABLE */}

            <div className="overflow-x-auto rounded-xl border border-gray-200">

              <table className="w-full text-sm">

                <thead className="bg-gray-50 border-b">

                  <tr>

                    <th className="px-6 py-3 text-left font-semibold">
                      Worker
                    </th>

                    <th className="px-6 py-3 text-left font-semibold">
                      Category
                    </th>

                    <th className="px-6 py-3 text-left font-semibold">
                      Phone
                    </th>

                    <th className="px-6 py-3 text-left font-semibold">
                      Location
                    </th>

                    <th className="px-6 py-3 text-left font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-3 text-left font-semibold">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {loading ? (

                    <tr>
                      <td colSpan={6} className="text-center py-6">
                        Loading workers...
                      </td>
                    </tr>

                  ) : filteredWorkers.length > 0 ? (

                    filteredWorkers.map((worker)=>(
                      <tr key={worker._id} className="border-b hover:bg-gray-50">

                        {/* WORKER INFO */}

                        <td className="px-6 py-4">

                          <p className="font-semibold">
                            {worker.fullName}
                          </p>

                          <p className="text-xs text-gray-500">
                            {worker.email}
                          </p>

                        </td>

                        <td className="px-6 py-4">
                          {worker.skillCategory}
                        </td>

                        <td className="px-6 py-4">
                          {worker.phone}
                        </td>

                        <td className="px-6 py-4">
                          {worker.location}
                        </td>

                        {/* STATUS */}

                        <td className="px-6 py-4">

                          {worker.status === "active" ? (

                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                              Active
                            </span>

                          ) : (

                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                              Suspended
                            </span>

                          )}

                        </td>

                        {/* ACTIONS */}

                        <td className="px-6 py-4 flex space-x-2">

                          {/* VIEW */}

                          <button
                            onClick={()=>navigate(`/admin/worker/${worker._id}`)}
                            className="p-2 hover:bg-blue-50 rounded-lg"
                          >
                            <Eye className="w-5 h-5 text-blue-600"/>
                          </button>

                          {/* BLOCK / UNBLOCK */}

                          {worker.status === "active" ? (

                            <button
                              onClick={()=>handleBlock(worker._id)}
                              className="p-2 hover:bg-red-50 rounded-lg"
                            >
                              <Ban className="w-5 h-5 text-red-600"/>
                            </button>

                          ) : (

                            <button
                              onClick={()=>handleUnblock(worker._id)}
                              className="p-2 hover:bg-green-50 rounded-lg"
                            >
                              <CheckCircle className="w-5 h-5 text-green-600"/>
                            </button>

                          )}

                        </td>

                      </tr>
                    ))

                  ) : (

                    <tr>
                      <td colSpan={6} className="text-center py-6 text-gray-600">
                        No workers found
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}