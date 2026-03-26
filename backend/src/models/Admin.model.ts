import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    phone: { type: String, default: "" },

    role: { type: String, default: "admin" },

    avatar: { type: String, default: "" },

    address: { type: String, default: "" },

    city: { type: String, default: "" },

    password: { type: String, required: true },

    status: { type: String, default: "active" },

    otp: { type: String, default: null },

    otpExpiry: { type: Number, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Admin", adminSchema);