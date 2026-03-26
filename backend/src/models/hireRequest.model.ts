import mongoose from "mongoose";

const hireRequestSchema = new mongoose.Schema(
  {
    businessId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },
    workerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Worker",
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
requestType:{
type:String,
enum:["worker","business"],
required:true
},
    status: {
      type: String,
     enum: ["pending","accepted","completed","rejected"],
      default: "pending",
    },

    message: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("HireRequest", hireRequestSchema);