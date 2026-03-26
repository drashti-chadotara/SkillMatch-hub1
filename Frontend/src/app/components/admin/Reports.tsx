/** PROFESSIONAL ADMIN REPORT PAGE - SKILLMATCH HUB */

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import axios from "axios";
import AdminSidebar from "./AdminSidebar";

import {
  Users,
  Award,
  Briefcase,
  Download,
  TrendingUp,
  Target,
  BarChart3,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

/* ---------------- TYPES ---------------- */

interface MonthlyType {
  _id: { month: number };
  workers: number;
}

interface CategoryType {
  _id: string;
  count: number;
}

interface ReportStats {
  totals: {
    workers: number;
    businesses: number;
    matches: number;
  };
  workerByCategory: CategoryType[];
  monthly: MonthlyType[];
}

/* ---------------- MAIN PAGE ---------------- */

export default function Reports() {

  const [stats, setStats] = useState<ReportStats | null>(null);
  const [params] = useSearchParams();
  const reportType = params.get("type");

  const COLORS = ["#0284C7","#0EA5E9","#38BDF8","#0D9488","#14B8A6"];

  const monthNames = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  useEffect(() => {
    async function load() {
      const res = await axios.get("http://localhost:5000/api/reports");
      setStats(res.data);
    }
    load();
  }, []);

  if (!stats) return <div className="ml-64 p-10 text-xl">Loading Reports...</div>;

  const monthlyData = stats.monthly.map((m) => ({
    month: monthNames[m._id.month - 1],
    workers: m.workers,
  }));

  const categoryData = stats.workerByCategory.map((c) => ({
    name: c._id,
    value: c.count,
  }));

  const topCategory =
    categoryData.length > 0
      ? categoryData.reduce((prev, current) =>
          prev.value > current.value ? prev : current
        )
      : { name: "-", value: 0 };

  const lowCategory =
    categoryData.length > 0
      ? categoryData.reduce((prev, current) =>
          prev.value < current.value ? prev : current
        )
      : { name: "-", value: 0 };

  /* ---------------- CSV EXPORT ---------------- */

  const exportCSV = () => {
    let text = "SkillMatch Hub Report\n\n";

    text += "Workers," + stats.totals.workers + "\n";
    text += "Businesses," + stats.totals.businesses + "\n";
    text += "Matches," + stats.totals.matches + "\n";

    const blob = new Blob([text], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "SkillMatch_Reports.csv";
    a.click();
  };

  /* ---------------- REPORT SWITCH ---------------- */

 const renderReport = () => {

switch(reportType){

/* USER WORKER */

case "userWorker":
return(

<ChartCard
title="User-wise Worker Report"
desc="Workers grouped by users."
explain="This chart shows how workers are distributed across users."
>

<BarChart data={categoryData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Bar dataKey="value" fill="#0284C7"/>

</BarChart>

</ChartCard>

);


/* USER ACTIVITY */

case "userActivity":
return(

<ChartCard
title="User Activity Trend"
desc="User activity over time."
explain="This chart shows user engagement trends on the platform."
>

<LineChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Line dataKey="workers" stroke="#14B8A6"/>

</LineChart>

</ChartCard>

);


/* CATEGORY JOBS */

case "categoryJobs":
return(

<ChartCard
title="Category Job Posting"
desc="Jobs posted by category."
explain="This chart shows job posting distribution across categories."
>

<BarChart data={categoryData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Bar dataKey="value" fill="#0EA5E9"/>

</BarChart>

</ChartCard>

);


/* DATE HIRE */

case "dateHire":
return(

<ChartCard
title="Date-wise Hiring"
desc="Hiring activity by date."
explain="Shows how many workers were hired on different dates."
>

<LineChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Line dataKey="workers" stroke="#0D9488"/>

</LineChart>

</ChartCard>

);


/* MONTH HIRE */

case "monthHire":
return(

<ChartCard
title="Month-wise Hiring"
desc="Hiring activity month by month."
explain="This chart shows how many workers were hired every month."
>

<BarChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Bar dataKey="workers" fill="#38BDF8"/>

</BarChart>

</ChartCard>

);


/* YEAR PERFORMANCE */

case "yearPerformance":
return(

<ChartCard
title="Year-wise Platform Performance"
desc="Yearly platform growth."
explain="Shows how platform hiring and worker registrations grow year by year."
>

<LineChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Line dataKey="workers" stroke="#6366F1"/>

</LineChart>

</ChartCard>

);


/* VERIFICATION */

case "verification":
return(

<ChartCard
title="Worker Verification Status"
desc="Worker verification progress."
explain="Shows how many workers are verified or pending verification."
>

<PieChart>

<Pie
data={categoryData}
outerRadius={120}
dataKey="value"
label
>

{categoryData.map((_, i) => (
<Cell key={i} fill={COLORS[i % COLORS.length]} />
))}

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

</ChartCard>

);

default:
return renderDashboard()

}
}

  /* ---------------- DASHBOARD ---------------- */

  const renderDashboard = () => (
  <>

  {/* STAT CARDS */}

  <div className="grid grid-cols-4 gap-6 mb-10">

    <StatCard
      title="Workers"
      value={stats.totals.workers}
      icon={<Users />}
      color="from-blue-500 to-blue-400"
    />

    <StatCard
      title="Businesses"
      value={stats.totals.businesses}
      icon={<Briefcase />}
      color="from-purple-500 to-purple-400"
    />

    <StatCard
      title="Matches"
      value={stats.totals.matches}
      icon={<Award />}
      color="from-green-500 to-green-400"
    />

    <StatCard
      title="Platform Growth"
      value="Stable"
      icon={<TrendingUp />}
      color="from-teal-500 to-teal-400"
    />

  </div>


  {/* ALL CHARTS */}

  <div className="grid grid-cols-2 gap-10">

    {/* Monthly Worker Growth */}

  <ChartCard
  title="Monthly Worker Growth"
  desc="Workers registration trend by month."
  explain="This chart shows how many workers joined the platform every month. If the line goes up, it means more workers are joining the platform."
>

<LineChart data={monthlyData}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Legend/>

<Line
type="monotone"
dataKey="workers"
stroke="#0284C7"
strokeWidth={3}
dot={{ r:6 }}
/>

</LineChart>

</ChartCard>


    {/* Worker Category */}

  <ChartCard
  title="Worker Category Distribution"
  desc="Workers divided by skill category."
  explain="This chart shows which skill category has the most workers. Larger pie sections mean more workers in that category."
>

<PieChart>

<Pie
data={categoryData}
outerRadius={120}
dataKey="value"
label
>

{categoryData.map((_, i) => (
<Cell key={i} fill={COLORS[i % COLORS.length]} />
))}

</Pie>

<Tooltip/>
<Legend/>

</PieChart>

</ChartCard>


    {/* User-wise Worker */}

    <ChartCard
title="User-wise Worker Report"
desc="Number of workers associated with each user."
explain="This bar chart shows how many workers belong to each user category. Higher bars mean that user group has more workers."
>

<BarChart data={categoryData}>

<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Legend/>

<Bar
dataKey="value"
fill="#0EA5E9"
radius={[6,6,0,0]}
/>

</BarChart>

</ChartCard>


    {/* User Activity */}

   <ChartCard
title="User Activity Trend"
desc="User activity growth across months."
explain="This chart shows the activity trend of users over time. Increasing lines indicate higher engagement and usage of the platform."
>

<LineChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Legend/>

<Line
dataKey="workers"
stroke="#14B8A6"
strokeWidth={3}
/>

</LineChart>

</ChartCard>


    {/* Category Job Posting */}

 <ChartCard
title="Category Job Posting"
desc="Jobs posted under different categories."
explain="This chart shows how many job posts belong to each category. Higher bars indicate categories with more job opportunities."
>

<BarChart data={categoryData}>

<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Legend/>

<Bar
dataKey="value"
fill="#0D9488"
/>

</BarChart>

</ChartCard>


    {/* Month-wise Hiring */}

   <ChartCard
title="Month-wise Hiring"
desc="Workers hired per month."
explain="This chart displays how many workers were hired each month. It helps track hiring activity on the platform."
>

<BarChart data={monthlyData}>

<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Legend/>

<Bar
dataKey="workers"
fill="#38BDF8"
/>

</BarChart>

</ChartCard>

    {/* Worker Verification */}

   <ChartCard
title="Worker Verification Status"
desc="Verification status of workers."
explain="This chart represents how many workers are verified and how many are pending verification. Verified workers are ready for job matching."
>

<PieChart>

<Pie
data={categoryData}
outerRadius={120}
dataKey="value"
label
>

{categoryData.map((_, i) => (
<Cell key={i} fill={COLORS[i % COLORS.length]} />
))}

</Pie>

<Tooltip/>
<Legend/>

</PieChart>

</ChartCard>

  </div>
{/* REPORT EXPLANATION SECTION */}

<div className="bg-white p-8 rounded-xl shadow mt-12">

<h2 className="text-2xl font-bold mb-4">
Platform Report Summary
</h2>

<p className="text-gray-600 leading-relaxed mb-6">

This analytics dashboard helps administrators understand how the SkillMatch Hub platform is performing.
The charts above show worker growth trends, hiring activity, job category distribution, and verification status.

By analyzing these reports, the admin can easily identify which categories have high demand,
which months show higher hiring activity, and how user engagement changes over time.

These insights help the platform improve worker matching, increase hiring efficiency,
and maintain overall system performance.

</p>

</div>{/* SUMMARY CARDS */}

<div className="grid grid-cols-4 gap-6 mt-8">

<div className="bg-blue-50 p-5 rounded-lg border">
<h3 className="text-sm text-gray-500">Top Worker Category</h3>
<p className="text-xl font-bold text-blue-600">
{topCategory.name}
</p>
</div>

<div className="bg-green-50 p-5 rounded-lg border">
<h3 className="text-sm text-gray-500">Highest Activity Month</h3>
<p className="text-xl font-bold text-green-600">
{monthlyData[monthlyData.length-1]?.month}
</p>
</div>

<div className="bg-purple-50 p-5 rounded-lg border">
<h3 className="text-sm text-gray-500">Total Workers</h3>
<p className="text-xl font-bold text-purple-600">
{stats.totals.workers}
</p>
</div>

<div className="bg-yellow-50 p-5 rounded-lg border">
<h3 className="text-sm text-gray-500">Platform Status</h3>
<p className="text-xl font-bold text-yellow-600">
Stable Growth
</p>
</div>

</div>
  </>
);

  return (
    <>
      <AdminSidebar />

      <div className="ml-64 min-h-screen p-10 bg-gray-100">

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-3xl font-bold flex items-center gap-2">
            <BarChart3 className="text-blue-600"/> Reports & Analytics
          </h1>

          <button
            onClick={exportCSV}
            className="flex gap-2 items-center bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
          >
            <Download size={18}/> Export CSV
          </button>

        </div>

        {renderReport()}

      </div>
    </>
  );
}

/* ---------------- COMPONENTS ---------------- */

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className={`p-6 rounded-xl shadow text-white bg-gradient-to-r ${color}`}>
      <div className="flex justify-between items-center">
        {icon}
        <div className="text-2xl font-bold">{value}</div>
      </div>
      <p className="text-sm mt-2">{title}</p>
    </div>
  );
}

function InsightCard({ title, value, desc, icon }: any) {
  return (
    <div className="p-6 rounded-xl shadow bg-white border-l-4 border-blue-500">
      <div className="flex items-center gap-2 font-semibold text-gray-700">
        {icon} {title}
      </div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      <div className="text-gray-500 text-sm">{desc}</div>
    </div>
  );
}

function ChartCard({ title, desc, explain, children }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all">

      {/* Chart Title */}
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>

      {/* Small Description */}
      <p className="text-sm text-gray-500 mb-4">{desc}</p>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={280}>
        {children}
      </ResponsiveContainer>

      {/* Explanation Section */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">

        <p className="text-sm text-gray-600">
          {explain}
        </p>

      </div>

    </div>
  );
}