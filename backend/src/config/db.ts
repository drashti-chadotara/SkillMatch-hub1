import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error("❌ Missing MONGO_URI");
      process.exit(1);
    }

    await mongoose.connect(uri);
    console.log("🔥 MongoDB Connected Successfully!");
  } catch (err) {
    console.error("❌ DB Connection Failed:", err);
    process.exit(1);
  }
};

export default connectDB;