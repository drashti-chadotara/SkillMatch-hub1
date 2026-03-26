import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({

chatId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Chat",
required:true
},

senderId:{
type:mongoose.Schema.Types.ObjectId,
required:true
},

senderRole:{
type:String,
enum:["business","worker"],
required:true
},

message:{
type:String,
required:true
},

seen:{
type:Boolean,
default:false
}

},{timestamps:true});

export default mongoose.model("Message",messageSchema);