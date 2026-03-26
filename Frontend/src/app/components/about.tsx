import { Link } from "react-router-dom";
import {
  CheckCircle,
  Users,
  Briefcase,
  Shield,
  Target,
  Award,
  TrendingUp,
  ArrowLeftCircle,
  ClipboardList,
  BookOpen,
  Info,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">

      {/* ================= HEADER ================= */}
      <div className="bg-white shadow-md py-6">
        <div className="max-w-7xl mx-auto px-6 flex items-center space-x-4">
          <img
            src="/src/assets/logo.png"
            className="w-16 h-16 object-contain"
            alt="SkillMatch Logo"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">About SkillMatch Hub</h1>
            <p className="text-gray-500 text-sm">Connecting Skills With Opportunities</p>
          </div>

          <div className="ml-auto">
            <Link
              to="/"
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
            >
              <ArrowLeftCircle size={20} />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Smart Skill Matching for a Smarter Workforce
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            SkillMatch Hub is a modern workforce platform designed to connect skilled workers
            with businesses, startups, and individuals who require reliable talent.
          </p>

          <p className="text-gray-700 text-lg">
            Our mission is simple — **Provide verified, trustworthy, and fast hiring solutions**
            that empower workers and help businesses grow.
          </p>
        </div>

        <img
          src="/src/assets/skill.png"
          className="rounded-2xl shadow-2xl"
          alt="About SkillMatch"
        />
      </section>

      {/* ================= OUR MISSION, VISION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Our Core Values</h3>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <Target className="w-14 h-14 text-blue-600 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-2">Our Mission</h4>
            <p className="text-gray-600">
              To help every skilled worker access genuine earning opportunities while helping
              businesses find verified labor instantly.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <Award className="w-14 h-14 text-teal-600 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-2">Our Vision</h4>
            <p className="text-gray-600">
              A future where skills and opportunities meet seamlessly using
              technology-driven smart matching.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <Shield className="w-14 h-14 text-cyan-600 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-2">Our Commitment</h4>
            <p className="text-gray-600">
              Verified profiles, safe communication, secure hiring process,
              and transparent reviews.
            </p>
          </div>

        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">
            How SkillMatch Hub Works
          </h3>

          <div className="grid md:grid-cols-2 gap-12">

            <div>
              <h4 className="text-2xl font-bold mb-4 flex items-center">
                <Users className="mr-2 text-blue-600" /> For Workers
              </h4>

              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center"><CheckCircle className="text-blue-600 mr-2" /> Create your verified profile</li>
                <li className="flex items-center"><CheckCircle className="text-blue-600 mr-2" /> Take skill tests</li>
                <li className="flex items-center"><CheckCircle className="text-blue-600 mr-2" /> Get matched with jobs automatically</li>
                <li className="flex items-center"><CheckCircle className="text-blue-600 mr-2" /> Chat with business owners</li>
              </ul>
            </div>

            <div>
              <h4 className="text-2xl font-bold mb-4 flex items-center">
                <Briefcase className="mr-2 text-teal-600" /> For Business Owners
              </h4>

              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center"><CheckCircle className="text-teal-600 mr-2" /> Post job requirements</li>
                <li className="flex items-center"><CheckCircle className="text-teal-600 mr-2" /> View matched workers</li>
                <li className="flex items-center"><CheckCircle className="text-teal-600 mr-2" /> Hire verified talent</li>
                <li className="flex items-center"><CheckCircle className="text-teal-600 mr-2" /> Track completed hires</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PLATFORM RULES ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">

  <h3 className="text-3xl font-bold text-center mb-12 flex items-center justify-center">
    <ClipboardList className="mr-3 text-blue-600" />
    Platform Rules & Safety Guidelines
  </h3>

 <div className="flex justify-center bg-white p-10 rounded-2xl shadow-lg">

    <img
      src="/src/assets/2.png"
      alt="SkillMatch Rules & Guidelines"
      className="w-[800px] rounded-2xl shadow-xl"
    />

  </div>

</section>

      {/* ================= FOOTER ================= */}
      <footer className="text-center py-6 text-gray-500">
        © 2026 SkillMatch Hub — All Rights Reserved
      </footer>

    </div>
  );
}