import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Building,
  Mail,
  Lock,
  Phone,
  MapPin,
  Globe,
  Target
} from 'lucide-react';

export default function BusinessRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    location: '',
    website: '',
    businessType: '',
    hiringSize: '',
  });

  const [errors, setErrors] = useState<any>({});
  const [hiringOptions, setHiringOptions] = useState<string[]>([]);

  // ================= VALIDATIONS =================

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone: string) =>
    /^[0-9]{10}$/.test(phone);

  const validatePassword = (password: string) =>
    /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/.test(password);

  const validateForm = () => {
    let newErrors: any = {};

    if (!formData.businessName.trim())
      newErrors.businessName = "Name is required";

    if (!validateEmail(formData.email))
      newErrors.email = "Enter valid email address";

    if (!validatePhone(formData.phone))
      newErrors.phone = "Phone must be 10 digits";

    if (!formData.location.trim())
      newErrors.location = "Location is required";

    if (!formData.businessType)
      newErrors.businessType = "Please select hiring type";

    if (!formData.hiringSize)
      newErrors.hiringSize = "Please select hiring requirement";

    if (!validatePassword(formData.password))
      newErrors.password =
        "Password must be 8+ characters, include 1 number & 1 special character";

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ================= BUSINESS TYPE LOGIC =================

  const handleBusinessTypeChange = (type: string) => {
    setFormData({ ...formData, businessType: type, hiringSize: '' });

    if (type === 'individual') {
      setHiringOptions(['Need 1 Worker', 'Need 2 Workers', '3+ Workers']);
    } else if (type === 'shop') {
      setHiringOptions(['1-2 Workers', '3-5 Workers', '5+ Workers']);
    } else if (type === 'startup') {
      setHiringOptions(['1-3 Workers', '3-10 Workers', '10+ Workers']);
    } else if (type === 'company') {
      setHiringOptions(['1-5 Workers', '5-20 Workers', '20+ Workers', 'Bulk Hiring']);
    } else if (type === 'society') {
      setHiringOptions(['1 Worker', '2-3 Workers', '4+ Workers']);
    } else {
      setHiringOptions([]);
    }
  };

  // ================= SUBMIT =================

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    const res = await axios.post(
      "http://localhost:5000/api/business/register",
      formData
    );

    alert("Business registered successfully!");
    navigate("/business/login");

  } catch (error: any) {
    console.log(error);

    alert(error.response?.data?.message || "Something went wrong");
  }
};

  // ================= UI =================

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
{/* Header */}
<div className="text-center mb-8">
  <Link to="/" className="inline-flex items-center space-x-3 mb-4">
    
    {/* Logo Image */}
    <img
      src="/src/assets/logo.png"
      alt="SkillMatch Hub Logo"
      className="w-12 h-12 object-contain"
    />

    {/* Title */}
    <div className="text-left">
      <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
        SkillMatch Hub
      </h1>
      <p className="text-xs text-gray-500 tracking-wide">
        Smart Local Skill Hiring Platform
      </p>
    </div>

  </Link>

  <h2 className="text-3xl font-bold text-gray-900 mb-2">
    Business / Hiring Registration
  </h2>

  <p className="text-gray-600">
    Register to hire skilled workers easily
  </p>
</div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name (Individual / Business)
              </label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg ${
                    errors.businessName ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter your name or business name"
                />
              </div>
              {errors.businessName && (
                <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter your email address"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter 10 digit phone number"
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg ${
                    errors.location ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="City / Area"
                />
              </div>
              {errors.location && (
                <p className="text-red-500 text-sm mt-1">{errors.location}</p>
              )}
            </div>

            {/* Business Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Hiring Type
              </label>

              <select
                value={formData.businessType}
                onChange={(e) => handleBusinessTypeChange(e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg ${
                  errors.businessType ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select type</option>
                <option value="individual">Individual / Household</option>
                <option value="shop">Shop / Small Business</option>
                <option value="startup">Startup</option>
                <option value="company">Company / Corporate</option>
                <option value="society">Residential Society</option>
              </select>

              {errors.businessType && (
                <p className="text-red-500 text-sm mt-1">{errors.businessType}</p>
              )}
            </div>

            {/* Dynamic Hiring Size */}
            {hiringOptions.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Hiring Requirement
                </label>

                <select
                  value={formData.hiringSize}
                  onChange={(e) =>
                    setFormData({ ...formData, hiringSize: e.target.value })
                  }
                  className={`w-full px-4 py-3 border rounded-lg ${
                    errors.hiringSize ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select hiring size</option>
                  {hiringOptions.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                {errors.hiringSize && (
                  <p className="text-red-500 text-sm mt-1">{errors.hiringSize}</p>
                )}
              </div>
            )}

            {/* Website */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Website (Optional)
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg"
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Min 8 chars, 1 number & 1 special char"
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  className={`w-full pl-11 pr-4 py-3 border rounded-lg ${
                    errors.confirmPassword ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Re-enter password"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 shadow-lg"
            >
              Register & Start Hiring
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
