import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
  {
    profilePic: { type: String, default: "" },
    businessName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    location: { type: String, required: true },
    website: { type: String, default: "" },
    businessType: { type: String, required: true },
    hiringSize: { type: String, required: true },

    otp: { type: String, default: null },
    otpExpiry: { type: Number, default: null },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },
  },
  { timestamps: true }
);
export default mongoose.model("Business", businessSchema);