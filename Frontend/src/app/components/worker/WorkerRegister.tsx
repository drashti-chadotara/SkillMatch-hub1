import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, MapPin, Briefcase } from 'lucide-react';

export default function WorkerRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    location: '',
    skillCategory: '',
  });

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const res = await fetch("http://localhost:5000/api/auth/worker/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (res.ok) {
    alert("Account Created Successfully!");
    navigate("/worker/login");
  } else {
    alert(data.message);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src="/src/assets/logo.png"
                alt="SkillMatch Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-gray-900">SkillMatch Hub</span>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Worker Registration</h1>
          <p className="text-gray-600">Create your account to start your skill journey</p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* FULL NAME */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            {/* PHONE */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
            </div>

            {/* LOCATION */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="City, State"
                  required
                />
              </div>
            </div>

            {/* SKILL CATEGORY */}
           <select
  value={formData.skillCategory}
  onChange={(e) => setFormData({ ...formData, skillCategory: e.target.value })}
  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  required
>
  <option value="">Select a category</option>

  {/* MEN WORK CATEGORIES */}
  <optgroup label="Men Work Categories">
    <option value="electrician">Electrician</option>
    <option value="plumber">Plumber</option>
    <option value="carpenter">Carpenter</option>
    <option value="painter">Painter</option>
    <option value="ac-technician">AC Technician</option>
    <option value="refrigerator-repair">Refrigerator Repair</option>
    <option value="mechanic">Mechanic</option>
    <option value="driver">Driver</option>
    <option value="welder">Welder</option>
    <option value="construction-worker">Construction Worker</option>
    <option value="security-guard">Security Guard</option>
  </optgroup>

  {/* WOMEN WORK CATEGORIES */}
  <optgroup label="Women Work Categories">
    <option value="beautician">Beautician</option>
    <option value="hair-stylist">Hair Stylist</option>
    <option value="mehndi-artist">Mehndi Artist</option>
    <option value="makeup-artist">Makeup Artist</option>
    <option value="ladies-tailor">Ladies Tailor</option>
    <option value="housemaid">House Maid</option>
  <option value="nanny">Nanny</option>
    <option value="cook">Home Cook</option>
    <option value="tiffin-service">Tiffin Service</option>
  </optgroup>

  {/* LOCAL SERVICE PROVIDERS */}
  <optgroup label="Local Services">
    <option value="photographer">Photographer</option>
    <option value="videographer">Videographer</option>
   <option value="video-editor">Video Editor</option>
    <option value="graphic-designer">Graphic Designer</option>
    <option value="printer">Printer / Flex Banner</option>
    <option value="event-planner">Event Planner</option>
    <option value="dj-artist">DJ Artist</option>
    <option value="caterer">Caterer</option>
    <option value="decoration-service">Decoration Service</option>
  </optgroup>

  {/* HOME SERVICES */}
  <optgroup label="Home Services">
    <option value="cleaning-service">Home Cleaning</option>
    <option value="water-filter-service">Water Filter Repair</option>
    <option value="gardener">Gardener</option>
    <option value="pest-control">Pest Control</option>
    <option value="laundry-service">Laundry / Ironing</option>
    <option value="pet-care">Pet Care</option>
  </optgroup>

  {/* TECH & DIGITAL SERVICES */}
  <optgroup label="Digital & Online Services">
    <option value="web-designer">Web Designer</option>
  <option value="web-developer">Web Developer</option>
    <option value="digital-marketer">Digital Marketer</option>
    <option value="seo-expert">SEO Expert</option>
    <option value="logo-designer">Logo Designer</option>
    <option value="content-writer">Content Writer</option>
    <option value="social-media-manager">Social Media Manager</option>
    <option value="app-developer">App Developer</option>
    <option value="data-entry">Data Entry</option>
    <option value="translator">Translator</option>
  </optgroup>

  {/* EDUCATION & SKILL TRAINERS */}
  <optgroup label="Education & Training">
    <option value="home-tutor">Home Tutor</option>
    <option value="yoga-trainer">Yoga Trainer</option>
    <option value="fitness-trainer">Fitness Trainer</option>
    <option value="dance-teacher">Dance Teacher</option>
    <option value="music-teacher">Music Teacher</option>
  </optgroup>
</select>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Create a strong password"
                  required
                />
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300 shadow-lg"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/worker/login" className="text-blue-600 font-semibold hover:text-blue-700">
                Login here
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}