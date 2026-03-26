
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import {
  LayoutDashboard,
  Briefcase,
  Award,
  User,
  MessageSquare,
  LogOut,
  Bell
} from "lucide-react";

export default function WorkerNavbar() {

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [requestCount, setRequestCount] = useState<number>(0);

  const worker = JSON.parse(localStorage.getItem("workerData") || "{}");

  const navItems = [
    { name: "Dashboard", path: "/worker/dashboard", icon: LayoutDashboard },
    { name: "Job Matches", path: "/worker/job-matches", icon: Briefcase },
    { name: "Skill Test", path: "/worker/skill-test", icon: Award },
    { name: "Profile", path: "/worker/profile", icon: User },
    { name: "Chat", path: "/worker/chat", icon: MessageSquare },
  ];

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    localStorage.removeItem("workerData");
    navigate("/");
  };

  /* ================= FETCH REQUEST COUNT ================= */

  const fetchRequestCount = async () => {

    if (!worker?._id) return;

    try {

      const res = await axios.get(
        `http://localhost:5000/api/hire/count/${worker._id}`
      );

      setRequestCount(res.data.count || 0);

    } catch (err) {

      console.log("Notification error:", err);

    }
  };

  /* ================= AUTO REFRESH ================= */

  useEffect(() => {

    fetchRequestCount();

    const interval = setInterval(() => {
      fetchRequestCount();
    }, 10000);

    return () => clearInterval(interval);

  }, []);

  return (

<header className="bg-gray-900/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-700">

<div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

{/* LOGO */}

<Link to="/worker/dashboard" className="flex items-center space-x-3">

<div className="bg-white p-2 rounded-xl shadow-md">

<img
src="/src/assets/logo.png"
alt="SkillMatch Hub"
className="w-10 h-10 object-contain"
/>

</div>

<div>

<h1 className="text-xl font-bold text-white">
SkillMatch Hub
</h1>

<p className="text-xs text-gray-400">
Worker Portal
</p>

</div>

</Link>


{/* DESKTOP NAV */}

<nav className="hidden md:flex items-center space-x-8">

{navItems.map((item)=>{

const Icon = item.icon;
const isActive = pathname === item.path;

return(

<Link
key={item.name}
to={item.path}
className={`flex items-center space-x-2 font-semibold transition-colors ${
isActive
? "text-teal-400"
: "text-gray-300 hover:text-white"
}`}
>

<Icon className="w-5 h-5"/>

<span>{item.name}</span>

</Link>

)

})}


{/* 🔔 NOTIFICATION */}

<Link
to="/worker/hire-requests"
className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 transition group"
>

<Bell className="w-5 h-5 text-gray-300 group-hover:text-white transition"/>

{requestCount > 0 && (

<span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-[20px] px-1 text-xs font-bold text-white bg-red-500 rounded-full animate-pulse shadow-lg">

{requestCount}

</span>

)}

<span className="absolute top-12 whitespace-nowrap bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
Hire Requests
</span>

</Link>

</nav>


{/* LOGOUT */}

<button
onClick={handleLogout}
className="flex items-center space-x-2 text-gray-300 hover:text-red-400 font-semibold"
>

<LogOut className="w-5 h-5"/>

<span>Logout</span>

</button>

</div>


{/* MOBILE NAV */}

<div className="md:hidden bg-gray-900 border-t border-gray-700 px-4 py-3 flex justify-between">

{navItems.map((item)=>{

const Icon = item.icon;
const isActive = pathname === item.path;

return(

<Link
key={item.name}
to={item.path}
className={`flex flex-col items-center text-sm ${
isActive
? "text-teal-400"
: "text-gray-300 hover:text-white"
}`}
>

<Icon className="w-6 h-6 mb-1"/>

<span>{item.name}</span>

</Link>

)

})}


{/* MOBILE NOTIFICATION */}

<Link
to="/worker/hire-requests"
className="relative flex flex-col items-center text-gray-300 hover:text-white transition"
>

<div className="relative">

<Bell className="w-6 h-6 mb-1"/>

{requestCount > 0 && (

<span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-[2px] rounded-full shadow animate-pulse">

{requestCount}

</span>

)}

</div>

<span>Requests</span>

</Link>

</div>

</header>

  );

}
