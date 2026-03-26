import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
{
businessId:{ type:mongoose.Schema.Types.ObjectId, ref:"Business", required:true },

jobTitle:{ type:String, required:true },
category:{ type:String, required:true },
location:{ type:String, required:true },
jobType:{ type:String, required:true },
salary:{ type:String, required:true },
experience:{ type:String, required:true },
description:{ type:String, required:true },
requirements:{ type:String, required:true },
startDate:{ type:String, required:true },

status:{
type:String,
enum:["active","inactive","completed"],
default:"active"
}

},
{ timestamps:true }
);

export default mongoose.model("Job", jobSchema);