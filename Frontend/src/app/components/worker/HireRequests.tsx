import { useEffect, useState } from "react";
import WorkerNavbar from "./WorkerNavbar";
import axios from "axios";
import { CheckCircle, XCircle, Building2, Phone, Briefcase } from "lucide-react";

interface RequestType {
  _id: string;
  status: string;
  businessId: {
    businessName: string;
    phone: string;
    email: string;
  };
  jobId: {
    jobTitle: string;
  };
}

export default function HireRequests() {

  const worker = JSON.parse(localStorage.getItem("workerData") || "{}");

  const [requests, setRequests] = useState<RequestType[]>([]);

  useEffect(() => {

    axios
      .get(`http://localhost:5000/api/hire/worker/${worker._id}`)
      .then((res) => setRequests(res.data.requests))
      .catch((err) => console.log(err));

  }, []);

  const updateStatus = async (id: string, status: string) => {

    await axios.put(
      `http://localhost:5000/api/hire/update/${id}`,
      { status }
    );

    setRequests((prev) =>
      prev.map((r) =>
        r._id === id ? { ...r, status } : r
      )
    );

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

      <WorkerNavbar />

      <div className="max-w-5xl mx-auto py-10 px-4">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Hire Requests
        </h1>

        {requests.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <p className="text-gray-500 text-lg">
              No hire requests yet
            </p>
          </div>
        )}

        <div className="space-y-6">

          {requests.map((req) => (

            <div
              key={req._id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6"
            >

              {/* HEADER */}

              <div className="flex items-center justify-between mb-4">

                <div className="flex items-center space-x-4">

                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">

                    {req.businessId?.businessName?.charAt(0)}

                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-gray-900">
                      {req.businessId?.businessName}
                    </h2>

                    <p className="text-gray-500 flex items-center gap-1">
                      <Briefcase size={16}/>
                      {req.jobId?.jobTitle}
                    </p>

                  </div>

                </div>


                {/* STATUS BADGE */}

                {req.status !== "pending" && (

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold ${
                      req.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {req.status.toUpperCase()}
                  </span>

                )}

              </div>


              {/* CONTACT INFO */}

              <div className="flex items-center gap-2 text-gray-600 mb-4">

                <Phone size={16}/>
                <span>{req.businessId?.phone}</span>

              </div>


              {/* ACTION BUTTONS */}

              {req.status === "pending" && (

                <div className="flex gap-3">

                  <button
                    onClick={() => updateStatus(req._id,"accepted")}
                    className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition"
                  >
                    <CheckCircle size={18}/>
                    Accept
                  </button>

                  <button
                    onClick={() => updateStatus(req._id,"rejected")}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                  >
                    <XCircle size={18}/>
                    Reject
                  </button>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}