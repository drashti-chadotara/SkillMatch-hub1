import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Briefcase,
  Shield,
  Target,
  Award,
  TrendingUp,
  
} from "lucide-react";
import { useEffect } from "react";
/* ================= COLOR CONFIG ================= */

const colorStyles: any = {
  blue: {
    bg: "bg-blue-500",
    hoverBg: "hover:bg-blue-600",
    lightBg: "bg-blue-100",
    hoverLightBg: "hover:bg-blue-200",
    text: "text-blue-700",
    hoverText: "hover:text-blue-600",
    borderHover: "hover:border-blue-500",
    hoverItem: "hover:bg-blue-50",
  },
  teal: {
    bg: "bg-teal-500",
    hoverBg: "hover:bg-teal-600",
    lightBg: "bg-teal-100",
    hoverLightBg: "hover:bg-teal-200",
    text: "text-teal-700",
    hoverText: "hover:text-teal-600",
    borderHover: "hover:border-teal-500",
    hoverItem: "hover:bg-teal-50",
  },
  cyan: {
    bg: "bg-cyan-500",
    hoverBg: "hover:bg-cyan-600",
    lightBg: "bg-cyan-100",
    hoverLightBg: "hover:bg-cyan-200",
    text: "text-cyan-700",
    hoverText: "hover:text-cyan-600",
    borderHover: "hover:border-cyan-500",
    hoverItem: "hover:bg-cyan-50",
  },
  
};


  export default function HomePage() {

  const images = [
    "/src/assets/hero.png",
    "/src/assets/2 (2).png",
    "/src/assets/9.png",
    "/src/assets/6.png",
    "/src/assets/8.png"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  
  return (
    <div className="w-full overflow-x-hidden min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

      {/* ================= HEADER ================= */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center space-x-4">
            <img
              src="/src/assets/logo.png"
              alt="SkillMatch Hub Logo"
              className="w-14 h-14 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                SkillMatch Hub
              </h1>
              <p className="text-xs text-gray-500">
                Local Skill Audit & Workforce Matching
              </p>
            </div>
          </div>

          <NavbarDropdown />

        </div>
      </header>
 <div className="w-full bg-gradient-to-r from-blue-50 via-teal-50 to-cyan-50 py-20">

  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

    {/* LEFT */}
    <div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
        India’s <span className="text-teal-600">#1 platform</span>
      </h1>

      <p className="text-lg mb-6 text-gray-600">
        Find skilled workers, jobs, and opportunities with SkillMatch Hub
      </p>

      <div className="bg-white p-5 rounded-xl shadow-md border mb-6 max-w-md">
      <Link
        to="/worker/register"
        
      ><button className="w-full bg-teal-500 text-white font-semibold py-3 rounded-lg hover:bg-teal-600">
          Continue with Email
        </button></Link>
        

        <p className="text-xs mt-3 text-gray-500">
          By continuing, you agree to our Terms & Conditions
        </p>
      </div>

      {/* ✅ FIXED LINK */}
      <Link
        to="/business/register"
        className="text-teal-600 font-medium hover:underline"
      >
        Business sign up →
      </Link>
    </div>

    {/* RIGHT IMAGE SLIDER */}
    <div className="flex justify-center">
      <img
        src={images[current]}
        className="w-full max-w-md rounded-2xl shadow-xl transition-all duration-700"
      />
    </div>

  </div>

  {/* 🔥 MARQUEE */}
  <div className="mt-10 bg-white border-t py-4 overflow-hidden">
    <div className="whitespace-nowrap animate-marquee text-gray-600 font-medium">

      🚀 SkillMatch Hub connects workers & businesses &nbsp;&nbsp;&nbsp;
      💼 Hire trusted professionals بسهولة &nbsp;&nbsp;&nbsp;
      🛠 Verified skills • Smart matching • Fast hiring &nbsp;&nbsp;&nbsp;
      📈 Grow your career with real opportunities &nbsp;&nbsp;&nbsp;
      🔥 10K+ daily openings on SkillMatch Hub &nbsp;&nbsp;&nbsp;

    </div>
  </div>

</div>
      {/* ================= ABOUT SECTION ================= */}
      <div className="bg-gradient-to-r from-blue-100 via-teal-100 to-cyan-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div className="flex justify-center">
            <img
              src="/src/assets/logo.png"
              alt="SkillMatch Hub"
              className="w-80 h-80 object-contain drop-shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Empowering Local Skills
            </h2>

            <p className="text-lg text-gray-700 mb-4">
              SkillMatch Hub connects skilled workers with individuals,
              businesses, and organizations who need reliable help.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Whether it’s household repair, shop support, startup hiring,
              or corporate workforce needs — our platform ensures the right
              talent meets the right opportunity.
            </p>

            <p className="text-lg text-gray-700 font-semibold">
              Verified skills. Smart matching. Faster hiring.
            </p>
          </div>

        </div>
      </div>

      {/* ================= LOGIN CARDS ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">

          <Card
            icon={<Users className="w-8 h-8 text-white" />}
            title="Worker Portal"
            desc="Take skill tests, get matched with jobs, and grow professionally."
            color="blue"
            login="/worker/login"
            register="/worker/register"
          />

          <Card
            icon={<Briefcase className="w-8 h-8 text-white" />}
            title="Hiring Portal"
            desc="Hire skilled workers easily for home or business needs."
            color="teal"
            login="/business/login"
            register="/business/register"
          />

          <Card
            icon={<Shield className="w-8 h-8 text-white" />}
            title="Admin Portal"
            desc="Manage users, monitor system, and analyze platform performance."
            color="cyan"
            login="/admin/login"
          />

        </div>
      </div>

      {/* ================= FEATURES ================= */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-2xl shadow-lg p-10">
          <h3 className="text-3xl font-bold text-center mb-12">
            Platform Features
          </h3>

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <Feature
              icon={<Award className="w-10 h-10 text-blue-600 mx-auto mb-4" />}
              title="Skill Assessment"
              desc="Verified testing ensures worker credibility."
            />

            <Feature
              icon={<Target className="w-10 h-10 text-teal-600 mx-auto mb-4" />}
              title="Smart Matching"
              desc="AI-driven job & skill matching."
            />

            <Feature
              icon={<TrendingUp className="w-10 h-10 text-cyan-600 mx-auto mb-4" />}
              title="Growth Tracking"
              desc="Track performance and achievements."
            />

          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
     {/* ================= FINAL CALL-TO-ACTION SECTION ================= */}
<div className="w-full bg-gradient-to-r from-blue-500 via-teal-500 to-cyan-500 py-20 mt-10">
  <div className="max-w-6xl mx-auto px-6 text-center text-white">

    <h2 className="text-4xl font-extrabold drop-shadow-lg mb-6">
      Build Your Future With SkillMatch Hub
    </h2>

    <p className="text-lg opacity-90 max-w-3xl mx-auto mb-10">
      Whether you're a skilled worker looking for opportunities or a
      business owner searching for reliable professionals —
      SkillMatch Hub connects talent with demand through smart technology.
    </p>

    <div className="flex justify-center mb-14">
      <img
        src="./src/assets/1.png"
        alt="SkillMatch Illustration"
        className="w-full max-w-3xl rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div className="flex flex-wrap justify-center gap-6">
      <Link
        to="/worker/register"
        className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-blue-50"
      >
        Join as Worker
      </Link>

      <Link
        to="/business/register"
        className="bg-white text-teal-600 font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-teal-50"
      >
        Join as Business Owner
      </Link>

      <Link
        to="/about"
        className="bg-white text-cyan-600 font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-cyan-50"
      >
        Learn More
      </Link>
    </div>

  </div>
</div>

{/* ================= FOOTER ================= */}
<footer className="bg-white border-t mt-16">
  <div className="max-w-7xl mx-auto px-6 py-8 text-center text-gray-500">
    © 2026 SkillMatch Hub. All rights reserved.
  </div>
</footer>

    </div>
  );
}

/* ================= NAVBAR DROPDOWN ================= */

function NavbarDropdown() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className="flex items-center space-x-8 relative">
      <label><a href="/about">About Us</a></label>
      <Dropdown
        label="Worker"
        color="blue"
        open={openMenu === "worker"}
        onClick={() => toggleMenu("worker")}
        links={[
          { name: "Login", path: "/worker/login" },
          { name: "Register", path: "/worker/register" },
        ]}
      />

      <Dropdown
        label="Business / Owner"
        color="teal"
        open={openMenu === "business"}
        onClick={() => toggleMenu("business")}
        links={[
          { name: "Login", path: "/business/login" },
          { name: "Register", path: "/business/register" },
        ]}
      />

      <Dropdown
        label="Admin"
        color="cyan"
        open={openMenu === "admin"}
        onClick={() => toggleMenu("admin")}
        links={[{ name: "Login", path: "/admin/login" }]}
      />

    </div>
  );
}

/* ================= DROPDOWN ================= */

function Dropdown({ label, color, open, onClick, links }: any) {
  const styles = colorStyles[color];

  return (
    <div className="relative">
      <button
        onClick={onClick}
        className={`font-semibold text-gray-700 ${styles.hoverText}`}
      >
        {label}
      </button>

      {open && (
        <div className="absolute bg-white shadow-lg rounded-lg mt-2 w-40 border z-50">
          {links.map((link: any, i: number) => (
            <Link
              key={i}
              to={link.path}
              className={`block px-4 py-2 ${styles.hoverItem}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= CARD ================= */

function Card({ icon, title, desc, color, login, register }: any) {
  const styles = colorStyles[color];

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent ${styles.borderHover} transition-all`}>
      
      <div className={`w-16 h-16 ${styles.bg} rounded-xl flex items-center justify-center mb-6`}>
        {icon}
      </div>

      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 mb-6">{desc}</p>

      <div className="space-y-3">
        {login && (
          <Link
            to={login}
            className={`block w-full ${styles.bg} ${styles.hoverBg} text-white font-semibold py-3 rounded-lg text-center`}
          >
            Login
          </Link>
        )}

        {register && (
          <Link
            to={register}
            className={`block w-full ${styles.lightBg} ${styles.hoverLightBg} ${styles.text} font-semibold py-3 rounded-lg text-center`}
          >
            Register
          </Link>
        )}
      </div>
    </div>
  );
}

/* ================= FEATURE ================= */

function Feature({ icon, title, desc }: any) {
  return (
    <div>
      {icon}
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
