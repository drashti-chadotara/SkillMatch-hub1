import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, KeyRound, Lock, ClipboardCopy } from "lucide-react";
import axios from "axios";

export default function AdminForgotPassword() {
  const [step, setStep] = useState<"email" | "otp" | "reset" | "done">("email");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(""); // OTP STORE HERE
  const [timer, setTimer] = useState(0); // 2 min countdown

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  //////////////////////////////
  // TIMER EFFECT
  //////////////////////////////
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  //////////////////////////////
  // STEP 1 — SEND OTP
  //////////////////////////////
  const sendOtp = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await axios.post("http://localhost:5000/api/admin/forgot-password", { email });

      setGeneratedOtp(res.data.otp); // SHOW OTP
      setTimer(120); // 2 minutes countdown
      setStep("otp");

      setLoading(false);
    } catch (err) {
      setErrorMsg("Email not found");
      setLoading(false);
    }
  };

  //////////////////////////////
  // STEP 2 — VERIFY OTP
  //////////////////////////////
  const verifyOtp = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await axios.post("http://localhost:5000/api/admin/verify-otp", {
        email,
        otp,
      });

      if (res.data.success) {
        setStep("reset");
      } else {
        setErrorMsg("Invalid or expired OTP");
      }

      setLoading(false);
    } catch (err) {
      setErrorMsg("OTP verification failed");
      setLoading(false);
    }
  };

  //////////////////////////////
  // STEP 3 — RESET PASSWORD
  //////////////////////////////
  const resetPassword = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    if (newPassword !== confirmPassword) {
      setErrorMsg("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/admin/reset-password", {
        email,
        newPassword,
      });

      setStep("done");
      setLoading(false);
    } catch (err) {
      setErrorMsg("Error resetting password");
      setLoading(false);
    }
  };

  //////////////////////////////
  // RENDER UI
  //////////////////////////////
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 px-4">
      <div className="max-w-md w-full">
        
        {/* HEADER */}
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

          <h1 className="text-3xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-gray-600">Recover your admin account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">

          {errorMsg && (
            <p className="text-red-600 bg-red-100 px-3 py-2 rounded-lg text-center mb-3">
              {errorMsg}
            </p>
          )}

          {/* STEP 1 — EMAIL */}
          {step === "email" && (
            <form onSubmit={sendOtp} className="space-y-6">
              <label className="block text-sm font-semibold text-gray-700">Admin Email</label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                <input
                  type="email"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                  placeholder="admin@gmail.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-3 rounded-lg font-semibold">
                {loading ? "Sending..." : "Send OTP"}
              </button>

              <p className="text-center text-sm mt-4">
                Back to{" "}
                <Link to="/admin/login" className="text-cyan-600 font-semibold hover:underline">
                  Login
                </Link>
              </p>
            </form>
          )}

          {/* STEP 2 — OTP */}
          {step === "otp" && (
            <form onSubmit={verifyOtp} className="space-y-6">

              <label className="block text-sm font-semibold text-gray-700">Enter OTP</label>

              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                  placeholder="Enter OTP"
                  required
                />
              </div>

              {/* OTP DISPLAY */}
              <div className="text-center mt-3">
                <p className="text-green-600 font-semibold">
                  OTP: {generatedOtp}
                </p>

                {timer > 0 ? (
                  <p className="text-gray-500 text-sm mt-1">
                    Expires in: {timer}s
                  </p>
                ) : (
                  <p className="text-red-500 text-sm">OTP Expired! Try again</p>
                )}

                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(generatedOtp)}
                  className="mt-2 text-cyan-600 text-sm flex items-center justify-center gap-1"
                >
                  <ClipboardCopy size={16} /> Copy OTP
                </button>
              </div>

              <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg font-semibold">
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>
          )}

          {/* STEP 3 — RESET PASSWORD */}
          {step === "reset" && (
            <form onSubmit={resetPassword} className="space-y-6">
              <label className="block text-sm font-semibold text-gray-700">New Password</label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="New Password"
                  required
                />
              </div>

              <label className="block text-sm font-semibold text-gray-700">Confirm Password</label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="Confirm Password"
                  required
                />
              </div>

              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold">
                {loading ? "Updating..." : "Reset Password"}
              </button>
            </form>
          )}

          {/* STEP 4 — DONE */}
          {step === "done" && (
            <div className="text-center">
              <h2 className="text-xl font-bold text-green-600">Password Updated!</h2>
              <p className="text-gray-600 mt-2">Your password has been reset successfully.</p>

              <Link
                to="/admin/login"
                className="mt-6 inline-block bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Back to Login
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}