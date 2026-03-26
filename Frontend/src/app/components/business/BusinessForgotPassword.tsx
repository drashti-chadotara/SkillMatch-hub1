import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, KeyRound, Lock, ClipboardCopy } from "lucide-react";
import axios from "axios";

export default function BusinessForgotPassword() {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // TIMER
  useEffect(() => {
    if (timer <= 0) return;
    const t = setInterval(() => setTimer((p) => p - 1), 1000);
    return () => clearInterval(t);
  }, [timer]);

  /* =============================
            SEND OTP
  ============================== */
  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/business/forgot-password",
        { email }
      );

      setGeneratedOtp(res.data.otp);
      setTimer(120);
      setStep("otp");
    } catch (err) {
      setErrorMsg("Email not found");
    }

    setLoading(false);
  };

  /* =============================
            VERIFY OTP
  ============================== */
  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/business/verify-otp",
        { email, otp }
      );

      if (res.data.success) {
        setStep("reset");
      } else {
        setErrorMsg("Invalid or expired OTP");
      }
    } catch {
      setErrorMsg("OTP verification failed");
    }

    setLoading(false);
  };

  /* =============================
          RESET PASSWORD
  ============================== */
  const resetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    if (newPass !== confirmPass) {
      setErrorMsg("Passwords do not match");
      return setLoading(false);
    }

    try {
      await axios.post("http://localhost:5000/api/business/reset-password", {
        email,
        newPassword: newPass,
      });

      setStep("done");
    } catch {
      setErrorMsg("Error resetting password");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 px-4">
      <div className="max-w-md w-full">
        
        {/* HEADER */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <img src="/src/assets/logo.png" className="w-10 h-10 rounded-lg" />
            <span className="text-xl font-bold text-gray-900">SkillMatch Hub</span>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">Business Password Reset</h1>
          <p className="text-gray-600">Recover your business account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {errorMsg && (
            <p className="text-red-600 bg-red-100 p-2 rounded mb-3 text-center">
              {errorMsg}
            </p>
          )}

          {/* STEP 1 — EMAIL */}
          {step === "email" && (
            <form onSubmit={sendOtp} className="space-y-6">
              <label className="font-semibold">Business Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  className="w-full pl-11 py-3 border rounded-lg"
                  placeholder="business@mail.com"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-3 rounded-lg font-semibold">
                {loading ? "Sending..." : "Send OTP"}
              </button>

              <p className="text-center mt-4">
                Back to{" "}
                <Link to="/business/login" className="text-cyan-600 font-semibold">
                  Login
                </Link>
              </p>
            </form>
          )}

          {/* STEP 2 — OTP */}
          {step === "otp" && (
            <form onSubmit={verifyOtp} className="space-y-6">
              <label className="font-semibold">Enter OTP</label>

              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-11 py-3 border rounded-lg"
                  placeholder="Enter OTP"
                  onChange={(e) => setOtp(e.target.value)}
                  required
                />
              </div>

              <p className="text-green-600 text-center font-semibold">
                OTP: {generatedOtp}
              </p>

              {timer > 0 ? (
                <p className="text-sm text-gray-600 text-center">
                  Expires in {timer}s
                </p>
              ) : (
                <p className="text-sm text-red-500 text-center">OTP expired</p>
              )}

              <button
                type="button"
                className="text-blue-600 text-sm text-center w-full"
                onClick={() => navigator.clipboard.writeText(generatedOtp)}
              >
                <ClipboardCopy className="inline w-4 h-4" /> Copy OTP
              </button>

              <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg font-semibold">
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>
          )}

          {/* STEP 3 — RESET PASSWORD */}
          {step === "reset" && (
            <form onSubmit={resetPassword} className="space-y-6">
              <label className="font-semibold">New Password</label>
              <input
                type="password" required
                className="w-full py-3 border rounded-lg pl-3"
                onChange={(e) => setNewPass(e.target.value)}
              />

              <label className="font-semibold">Confirm Password</label>
              <input
                type="password" required
                className="w-full py-3 border rounded-lg pl-3"
                onChange={(e) => setConfirmPass(e.target.value)}
              />

              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold">
                {loading ? "Updating..." : "Reset Password"}
              </button>
            </form>
          )}

          {/* STEP 4 — DONE */}
          {step === "done" && (
            <div className="text-center">
              <h2 className="text-xl text-green-600 font-bold">Password Updated Successfully!</h2>
              <p className="text-gray-600 mt-2">You can now login.</p>

              <Link
                to="/business/login"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-lg mt-6 inline-block"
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