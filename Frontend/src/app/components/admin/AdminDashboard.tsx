import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Users,
  Briefcase,
  Settings,
  BarChart3,
  HelpCircle,
  ClipboardList
} from "lucide-react";

import AdminSidebar from "./AdminSidebar";

import { motion } from "framer-motion";

/* ---------------- TYPES ---------------- */

interface StatsType {
  totalWorkers: number;
  totalBusinesses: number;
  activeJobs: number;
  completedMatches: number;
}

interface ActivityType {
  action: string;
  name: string;
  time: string;
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function AdminDashboard() {

  const [activeTab, setActiveTab] = useState<"dashboard" | "help">("dashboard");

  const [stats, setStats] = useState<StatsType>({
    totalWorkers: 0,
    totalBusinesses: 0,
    activeJobs: 0,
    completedMatches: 0,
  });

  const [activities, setActivities] = useState<ActivityType[]>([]);

  /* LOAD DASHBOARD DATA */

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        const res = await axios.get("http://localhost:5000/api/dashboard");

        setStats(res.data);

        setActivities(res.data.recentActivities);

      } catch (error) {

        console.log("Dashboard load error:", error);

      }

    };

    loadDashboard();

  }, []);

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="ml-64 min-h-screen w-full bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 p-8">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Admin Panel
          </h2>

          <div className="flex gap-3">

            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-5 py-2 rounded-xl font-semibold flex items-center gap-2 ${
                activeTab === "dashboard"
                  ? "bg-cyan-600 text-white"
                  : "bg-white border"
              }`}
            >
              <BarChart3 className="w-5 h-5"/> Dashboard
            </button>

            <button
              onClick={() => setActiveTab("help")}
              className={`px-5 py-2 rounded-xl font-semibold flex items-center gap-2 ${
                activeTab === "help"
                  ? "bg-purple-600 text-white"
                  : "bg-white border"
              }`}
            >
              <HelpCircle className="w-5 h-5"/> Help Center
            </button>

          </div>

        </div>

        {/* ---------------- DASHBOARD ---------------- */}

        {activeTab === "dashboard" && (

          <>

            {/* WELCOME */}

            <div className="bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl shadow-lg p-8 text-white mb-10">

              <h2 className="text-3xl font-bold">
                Welcome Administrator
              </h2>

              <p>Monitor & Manage SkillMatch Hub</p>

            </div>

            {/* STATS */}

            <div className="grid md:grid-cols-4 gap-6 mb-10">

              <StatCard
                icon={<Users />}
                value={stats.totalWorkers}
                label="Total Workers"
                link="/admin/manage-workers"
              />

              <StatCard
                icon={<Briefcase />}
                value={stats.totalBusinesses}
                label="Businesses"
                link="/admin/manage-business"
              />

              <StatCard
                icon={<ClipboardList />}
                value={stats.activeJobs}
                label="Active Jobs"
                link="/admin/manage-jobs"
              />

              <StatCard
                icon={<ClipboardList />}
                value={stats.completedMatches}
                label="Completed Matches"
                link="/admin/manage-jobs"
              />

            </div>

            {/* MANAGEMENT CARDS */}

            <div className="grid md:grid-cols-2 gap-6 mb-10">

              <AdminCard
                to="/admin/manage-workers"
                icon={<Users />}
                title="Manage Workers"
                desc="Add or remove workers"
              />

              <AdminCard
                to="/admin/manage-business"
                icon={<Briefcase />}
                title="Manage Businesses"
                desc="Control business listings"
              />

              <AdminCard
                to="/admin/manage-categories"
                icon={<Settings />}
                title="Manage Categories"
                desc="Edit skill categories"
              />

              <AdminCard
                to="/admin/manage-jobs"
                icon={<ClipboardList />}
                title="Manage Jobs"
                desc="View active jobs & completed matches"
              />

              <AdminCard
                to="/admin/reports"
                icon={<BarChart3 />}
                title="Reports & Analytics"
                desc="View platform analytics"
              />

            </div>

            {/* ACTIVITIES */}

            <RecentActivities activities={activities} />

          </>

        )}

        {/* ---------------- HELP CENTER ---------------- */}

        {activeTab === "help" && <HelpSection />}

      </div>

    </div>
  );
}

/* ---------------- STAT CARD ---------------- */

function StatCard({ icon, value, label, link }: any) {

  return (
    <Link to={link}>

      <div className="bg-white rounded-xl p-6 shadow-lg cursor-pointer hover:scale-105 transition">

        <div className="flex justify-between mb-4">
          {icon}
          <span className="text-3xl font-bold">{value}</span>
        </div>

        <p className="text-gray-600">{label}</p>

      </div>

    </Link>
  );

}

/* ---------------- ADMIN CARD ---------------- */

function AdminCard({ to, icon, title, desc }: any) {

  return (

    <Link to={to}>

      <div className="bg-white border rounded-xl p-6 shadow-lg hover:shadow-xl">

        <div className="flex gap-4 mb-4">
          {icon}
          <h3 className="text-xl font-bold">{title}</h3>
        </div>

        <p>{desc}</p>

      </div>

    </Link>

  );

}

/* ---------------- RECENT ACTIVITIES ---------------- */

function RecentActivities({ activities }: any) {

  return (

    <div className="bg-white rounded-xl shadow-lg p-8 mt-10">

      <h3 className="text-2xl font-bold mb-6">
        Recent Activities
      </h3>

      {activities.length === 0 && (
        <p className="text-gray-500">
          No recent activity.
        </p>
      )}

      <div className="space-y-4">

        {activities.map((a:any, i:number) => (

          <div key={i} className="flex justify-between p-4 border rounded-lg">

            <div>
              <p className="font-semibold">{a.action}</p>
              <p className="text-gray-600">{a.name}</p>
            </div>

            <p className="text-gray-500 text-sm">
              {new Date(a.time).toLocaleString()}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

/* ---------------- HELP SECTION ---------------- */


function HelpSection() {

  const [step, setStep] = useState(1);

  const steps = [
    {
      title: "🎯 Step 1: Manage Users",
      desc: "Approve workers and businesses to keep platform clean."
    },
    {
      title: "💼 Step 2: Handle Jobs",
      desc: "Post, edit and monitor job listings."
    },
    {
      title: "🧠 Step 3: Skill Tests",
      desc: "Add skill tests to improve matching accuracy."
    },
    {
      title: "📊 Step 4: Analytics",
      desc: "Check reports to understand performance."
    },
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-xl">

      {/* 🎥 BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        className="absolute w-full h-full object-cover opacity-20"
      >
        <source src="/src/assets/help1.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="relative p-10 bg-gradient-to-br from-black/70 to-purple-900/70 text-white">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-6"
        >
          🎮 SkillMatch Admin Game Guide
        </motion.h2>

        {/* SUBTITLE */}
        <p className="text-center text-gray-200 mb-10">
          Learn & Master the dashboard like a pro 🚀
        </p>

        {/* PROGRESS BAR */}
        <div className="w-full bg-gray-700 rounded-full h-3 mb-8">
          <div
            className="bg-cyan-400 h-3 rounded-full transition-all"
            style={{ width: `${(step / steps.length) * 100}%` }}
          />
        </div>

        {/* STEP CARD */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-lg p-8 rounded-xl shadow-lg text-center"
        >
          <h3 className="text-2xl font-bold mb-4">
            {steps[step - 1].title}
          </h3>

          <p className="text-gray-200 mb-6">
            {steps[step - 1].desc}
          </p>

          <div className="flex justify-center gap-4">

            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-5 py-2 bg-gray-600 rounded-lg"
              >
                ⬅ Back
              </button>
            )}

            {step < steps.length ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-5 py-2 bg-cyan-500 rounded-lg hover:bg-cyan-600"
              >
                Next ➡
              </button>
            ) : (
              <button
                className="px-5 py-2 bg-green-500 rounded-lg"
              >
                ✅ Completed
              </button>
            )}

          </div>

        </motion.div>

        {/* SECOND VIDEO */}
        <div className="mt-10 rounded-xl overflow-hidden shadow-lg">
          <video
            autoPlay
            loop
            muted
            className="w-full h-[250px] object-cover"
          >
            <source src="/src/assets/help2.mp4" type="video/mp4" />
          </video>
        </div>

        {/* TIPS */}
        <div className="mt-10 bg-purple-800/50 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">💡 Pro Gamer Tips</h3>
         <ul className="list-disc pl-6 space-y-2 text-gray-200">
  <li>Log in daily to stay updated with platform activities</li>
  <li>Review reports regularly to make informed decisions</li>
  <li>Remove invalid or fake users to maintain platform quality</li>
  <li>Keep skills and categories updated for accurate job matching</li>
</ul>
        </div>

      </div>
    </div>
  );
}

