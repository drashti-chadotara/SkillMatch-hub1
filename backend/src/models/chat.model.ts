import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({

businessId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Business"
},

workerId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Worker"
},

jobId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Job"
},

lastMessage:{
type:String,
default:""
},

updatedAt:{
type:Date,
default:Date.now
}

},{timestamps:true})

export default mongoose.model("Chat",chatSchema)