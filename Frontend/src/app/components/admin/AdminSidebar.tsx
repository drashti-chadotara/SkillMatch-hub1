import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  List,
  Award,
  BarChart3,
  UserCog,
  LogOut,
  ChevronDown,
  ChevronRight,
  ClipboardList
} from "lucide-react";

export default function AdminSidebar() {

  const { pathname } = useLocation();
  const [reportOpen, setReportOpen] = useState(false);

  const adminId =
    localStorage.getItem("adminId") || "679fccdf6a847ea234a8c7af";

  /* REPORT SUB MENU */

  const reportItems = [
    { name: "All Reports", path: "/admin/reports" },
    { name: "User-wise Worker", path: "/admin/reports?type=userWorker" },
    { name: "User Activity", path: "/admin/reports?type=userActivity" },
    { name: "Category Jobs", path: "/admin/reports?type=categoryJobs" },
    { name: "Date-wise Hired", path: "/admin/reports?type=dateHire" },
    { name: "Month-wise Hiring", path: "/admin/reports?type=monthHire" },
    { name: "Year-wise Performance", path: "/admin/reports?type=yearPerformance" },
    { name: "Worker Verification", path: "/admin/reports?type=verification" },
  ];

  /* MAIN NAV */

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },

    { name: "Workers", path: "/admin/manage-workers", icon: Users },

    { name: "Businesses", path: "/admin/manage-business", icon: Briefcase },

    /* NEW PAGE */

    { name: "Manage Jobs", path: "/admin/manage-jobs", icon: ClipboardList },

    { name: "Categories", path: "/admin/manage-categories", icon: List },

    { name: "Skill Tests", path: "/admin/manage-skill-tests", icon: Award },
  ];

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-gray-900/95 backdrop-blur-xl shadow-xl border-r border-gray-800 flex flex-col z-50">

      {/* LOGO */}

      <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-800">
        <img src="/src/assets/logo.png" className="w-12 h-12" />

        <div>
          <h1 className="text-xl font-bold text-white">
            SkillMatch Hub
          </h1>

          <p className="text-xs text-gray-400">
            Admin Panel
          </p>
        </div>
      </div>

      {/* NAVIGATION */}

      <nav className="flex-1 px-4 py-6 overflow-y-auto">

        <ul className="space-y-2">

          {/* NORMAL MENU */}

          {navItems.map((item) => {

            const Icon = item.icon;
            const active = pathname === item.path;

            return (
              <li key={item.path}>

                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                    active
                      ? "bg-teal-600/25 text-teal-400 border border-teal-500"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`}
                >

                  <Icon className="w-5 h-5" />

                  {item.name}

                </Link>

              </li>
            );

          })}

          {/* REPORT DROPDOWN */}

          <li>

            <button
              onClick={() => setReportOpen(!reportOpen)}
              className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-gray-300 hover:bg-gray-800 rounded-lg"
            >

              <div className="flex items-center gap-3">

                <BarChart3 className="w-5 h-5" />

                Reports

              </div>

              {reportOpen
                ? <ChevronDown size={18}/>
                : <ChevronRight size={18}/>
              }

            </button>

            {reportOpen && (

              <ul className="ml-8 mt-2 space-y-2 border-l border-gray-700 pl-3">

                {reportItems.map((item) => {

                  const active =
                    pathname + window.location.search === item.path;

                  return (

                    <li key={item.path}>

                      <Link
                        to={item.path}
                        className={`block text-sm px-2 py-1 rounded transition ${
                          active
                            ? "text-teal-400 font-semibold"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >

                        {item.name}

                      </Link>

                    </li>

                  );

                })}

              </ul>

            )}

          </li>

          {/* PROFILE */}

          <li>

            <Link
              to={`/admin/edit-profile/${adminId}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                pathname.includes("/admin/edit-profile")
                  ? "bg-teal-600/25 text-teal-400 border border-teal-500"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >

              <UserCog className="w-5 h-5" />

              Edit Profile

            </Link>

          </li>

        </ul>

      </nav>

      {/* LOGOUT */}

      <div className="px-4 py-4 border-t border-gray-800">

        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600/20 hover:text-red-400 transition-all"
        >

          <LogOut className="w-5 h-5" />

          Logout

        </Link>

      </div>

    </aside>
  );
}