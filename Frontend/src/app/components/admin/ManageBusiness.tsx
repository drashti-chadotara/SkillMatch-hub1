import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Target, Search, Eye } from "lucide-react";
import AdminSidebar from "./AdminSidebar";

interface BusinessType {
  _id: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  hiringSize: string;
  status: "active" | "completed";
}

export default function ManageBusiness() {

  const navigate = useNavigate();

  const [searchTerm,setSearchTerm] = useState("");
  const [businesses,setBusinesses] = useState<BusinessType[]>([]);
  const [requests,setRequests] = useState<any[]>([]);

  /* ================= LOAD DATA ================= */

  const fetchData = async () => {

    try{

      const businessRes = await axios.get(
        "http://localhost:5000/api/business/all"
      );

      setBusinesses(businessRes.data);

      const hireRes = await axios.get(
        "http://localhost:5000/api/hire/all"
      );

      setRequests(hireRes.data.requests || []);

    }catch(err){

      console.log("Error fetching data:",err);

    }

  };

  useEffect(()=>{
    fetchData();
  },[]);

  /* ================= SEARCH ================= */

  const filtered = businesses.filter((b)=>
    b.businessName
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
  );

  return(

    <>

    <AdminSidebar/>

    <div className="ml-64 min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* BACK */}

        <Link
        to="/admin/dashboard"
        className="inline-flex items-center space-x-2 mb-6 text-gray-600 hover:text-gray-900"
        >

          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
            <Target className="w-5 h-5"/>
          </div>

          <span className="font-semibold">
            Back to Dashboard
          </span>

        </Link>

        {/* CARD */}

        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* HEADER */}

          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">

            <h1 className="text-3xl font-bold text-gray-900">
              Manage Businesses
            </h1>

            <div className="relative">

              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>

              <input
              type="text"
              value={searchTerm}
              onChange={(e)=>setSearchTerm(e.target.value)}
              className="pl-11 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-cyan-500"
              placeholder="Search business..."
              />

            </div>

          </div>

          {/* TABLE */}

          <div className="overflow-x-auto rounded-xl border border-gray-200">

            <table className="w-full text-sm">

              <thead className="bg-gray-50 border-b">

                <tr>

                  <th className="px-6 py-3 text-left font-semibold">
                    Business
                  </th>

                  <th className="px-6 py-3 text-left font-semibold">
                    Type
                  </th>

                  <th className="px-6 py-3 text-left font-semibold">
                    Phone
                  </th>

                  <th className="px-6 py-3 text-left font-semibold">
                    Hiring Size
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

              {filtered.length === 0 && (

                <tr>

                  <td colSpan={7} className="text-center p-6 text-gray-500">

                    No Businesses Found

                  </td>

                </tr>

              )}

              {filtered.map((b)=>{

                const businessRequests =
                requests.filter(
                  (r:any)=>r.businessId === b._id
                );

                const isCompleted =
                businessRequests.some(
                  (r:any)=>r.status === "completed"
                );

                return(

                  <tr
                  key={b._id}
                  className="border-b hover:bg-gray-50"
                  >

                    <td className="px-6 py-4">

                      <p className="font-semibold">
                        {b.businessName}
                      </p>

                      <p className="text-xs text-gray-500">
                        {b.email}
                      </p>

                    </td>

                    <td className="px-6 py-4">
                      {b.businessType}
                    </td>

                    <td className="px-6 py-4">
                      {b.phone}
                    </td>

                    <td className="px-6 py-4">
                      {b.hiringSize}
                    </td>

                    {/* STATUS */}

                    <td className="px-6 py-4">

                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">

                        {b.status}

                      </span>

                    </td>

                    {/* TASK STATUS */}

                  

                    {/* ACTIONS */}

                    <td className="px-6 py-4 flex space-x-2">

                      <button
                      className="p-2 hover:bg-blue-50 rounded-lg"
                      onClick={()=>navigate(`/admin/business/${b._id}`)}
                      >

                        <Eye className="w-5 h-5 text-blue-600"/>

                      </button>

                    </td>

                  </tr>

                )

              })}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

    </>

  );

}