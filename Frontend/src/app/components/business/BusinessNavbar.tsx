import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { User } from "lucide-react";

import {
  LayoutDashboard,
  Briefcase,
  Users,
  MessageSquare,
  LogOut,
  Bell
} from "lucide-react";

export default function BusinessNavbar() {

  const location = useLocation();
  const navigate = useNavigate();

  const business =
  JSON.parse(localStorage.getItem("businessData") || "{}");

  const [count,setCount] = useState(0);

  const handleLogout = () => {
    navigate("/");
  };

  const handleNotification = () => {
    navigate("/business/worker-requests");
  };

  const navItems = [
    { name: "Dashboard", path: "/business/dashboard", icon: LayoutDashboard },
    { name: "Job Posts", path: "/business/post-job", icon: Briefcase },
    { name: "Matches", path: "/business/matched-workers", icon: Users },
    { name: "Chat", path: "/business/chat", icon: MessageSquare },
   
  ];


  /* ================= FETCH NOTIFICATION COUNT ================= */

  useEffect(()=>{

    if(!business?._id) return;

    const fetchCount = async()=>{

      try{

        const res = await axios.get(
        `http://localhost:5000/api/hire/business/${business._id}`
        );

        const pending =
        res.data.requests.filter((r:any)=>r.status==="pending");

        setCount(pending.length);

      }catch(err){
        console.log(err);
      }

    };

    fetchCount();

  },[]);


  return (
    <header className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-20">

          {/* LEFT - LOGO */}

          <Link to="/business/dashboard" className="flex items-center space-x-4">

            <div className="bg-white p-2 rounded-xl shadow-md">
              <img
                src="/src/assets/logo.png"
                alt="SkillMatch Hub"
                className="w-10 h-10 object-contain"
              />
            </div>

            <div>
              <h1 className="text-white text-lg font-bold">
                SkillMatch Hub
              </h1>
              <p className="text-xs text-gray-400">
                Business Panel
              </p>
            </div>

          </Link>


          {/* CENTER NAVIGATION */}

          <nav className="flex items-center space-x-10">

            {navItems.map((item) => {

              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (

                <Link
                  key={item.name}
                  to={item.path}
                  className="relative flex items-center space-x-2 text-sm font-medium group"
                >

                  <Icon
                    className={`w-5 h-5 ${
                      isActive
                        ? "text-teal-400"
                        : "text-gray-400 group-hover:text-white"
                    }`}
                  />

                  <span
                    className={`${
                      isActive
                        ? "text-teal-400"
                        : "text-gray-300 group-hover:text-white"
                    }`}
                  >
                    {item.name}
                  </span>

                  {isActive && (
                    <span className="absolute -bottom-6 left-0 w-full h-[2px] bg-teal-400 rounded-full"></span>
                  )}

                </Link>

              );

            })}

          </nav>


          {/* RIGHT SIDE */}

          <div className="flex items-center space-x-6">

            {/* Notification */}

            <button
              onClick={handleNotification}
              className="relative text-gray-400 hover:text-yellow-400 transition"
            >

              <Bell className="w-5 h-5" />

              {count > 0 && (

                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>

              )}

            </button>


            {/* Logout */}
              <button
  onClick={() => navigate("/business/profile")}
  className="w-9 h-9 flex items-center justify-center bg-slate-800 rounded-full hover:bg-cyan-500 transition"
>
  <User className="w-5 h-5 text-white" />
</button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-400 hover:text-red-400 transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Logout</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}