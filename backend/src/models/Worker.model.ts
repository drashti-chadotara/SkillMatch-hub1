import mongoose from "mongoose";

const workerSchema = new mongoose.Schema(
{
  fullName:{ type:String, required:true },
  email:{ type:String, required:true, unique:true },
  phone:{ type:String, required:true },
  password:{ type:String, required:true },

  location:{ type:String, required:true },

  // ✅ SINGLE CATEGORY (FINAL FIX)
  skillCategory:{
    type:String,
    required:true
  },

  skills:{
    type:[String],
    default:[]
  },

  certifications:[
    {
      title:String,
      image:String
    }
  ],

  portfolio:{
    type:[String],
    default:[]
  },

  otp:{ type:String, default:null },
  otpExpiry:{ type:Number, default:null },

  status:{
    type:String,
    enum:["active","blocked"],
    default:"active"
  },

  lastScore:{ type:Number, default:0 },
  bestScore:{ type:Number, default:0 },
  skillScore:{ type:Number, default:0 },

  rating:{ type:Number, default:0 },
  totalReviews:{ type:Number, default:0 },

  jobs:{ type:Number, default:0 }

},
{ timestamps:true }
);

export default mongoose.model("Worker", workerSchema);