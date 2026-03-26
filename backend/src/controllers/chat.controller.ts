import mongoose from "mongoose";
import Chat from "../models/chat.model";
import Worker from "../models/Worker.model";
import Job from "../models/job.model";
import Message from "../models/message.model";

/* ===================================================== */
/* CHAT SUGGESTIONS */
/* ===================================================== */

export const getChatSuggestions = async (req:any,res:any)=>{

try{

const { userId, role } = req.params

let suggestions:any = []

/* WORKER SIDE */

if(role === "worker"){

const worker = await Worker.findById(userId)

if(!worker){
return res.json({success:true,suggestions:[]})
}

const jobs = await Job.find({
category:{
$regex:new RegExp(`^${worker.skillCategory}$`,"i")
},
status:"active"
}).populate("businessId","businessName")

suggestions = jobs.map((job:any)=>({

type:"job",
jobId:job._id,
businessId:job.businessId?._id,
jobTitle:job.jobTitle,
businessName:job.businessId?.businessName

}))

}

/* BUSINESS SIDE */

if(role === "business"){

const jobs = await Job.find({businessId:userId})

let workers:any[] = []

for(const job of jobs){

const matched = await Worker.find({
skillCategory:{
$regex:new RegExp(`^${job.category}$`,"i")
},
status:"active"
}).select("fullName skillCategory")

matched.forEach((w:any)=>{

workers.push({

type:"worker",
workerId:w._id,
businessId:userId,
workerName:w.fullName,
skill:w.skillCategory

})

})

}

suggestions = workers

}

res.json({
success:true,
suggestions
})

}catch(err){

console.log("SUGGESTION ERROR:",err)

res.status(500).json({
success:false,
message:"Suggestion error"
})

}

}


/* ===================================================== */
/* CHAT LIST */
/* ===================================================== */

export const getChatList = async(req:any,res:any)=>{

try{

const { userId, role } = req.params

const userObjectId = new mongoose.Types.ObjectId(userId)

let chats

if(role==="business"){

chats = await Chat.find({businessId:userObjectId})
.populate("workerId","fullName")
.populate("jobId","jobTitle")
.sort({updatedAt:-1})

}else{

chats = await Chat.find({workerId:userObjectId})
.populate("businessId","businessName")
.populate("jobId","jobTitle")
.sort({updatedAt:-1})

}

const result = await Promise.all(

chats.map(async(chat:any)=>{

/* LAST MESSAGE */

const lastMsg = await Message
.findOne({chatId:chat._id})
.sort({createdAt:-1})

/* UNREAD COUNT */

const unread = await Message.countDocuments({

chatId:chat._id,
seen:false,
senderId:{ $ne:userObjectId }

})

return{

...chat.toObject(),

lastMessage:lastMsg?.message || "",

unread

}

})

)

res.json({
success:true,
chats:result
})

}catch(err){

console.log("CHAT LIST ERROR:",err)

res.status(500).json({
success:false,
message:"Chat list error"
})

}

}


/* ===================================================== */
/* GET MESSAGES */
/* ===================================================== */

export const getMessages = async(req:any,res:any)=>{

try{

const { chatId } = req.params

const messages = await Message.find({chatId})
.sort({createdAt:1})

res.json({
success:true,
messages
})

}catch(err){

console.log("MESSAGES ERROR:",err)

res.status(500).json({
success:false,
message:"Messages error"
})

}

}


/* ===================================================== */
/* SEND MESSAGE */
/* ===================================================== */

export const sendMessage = async(req:any,res:any)=>{

try{

const { chatId,senderId,senderRole,message } = req.body

const msg = await Message.create({

chatId,
senderId,
senderRole,
message,
seen:false

})

/* UPDATE LAST MESSAGE */

await Chat.findByIdAndUpdate(

chatId,

{
lastMessage:message,
updatedAt:new Date()
}

)

res.json({
success:true,
message:msg
})

}catch(err){

console.log("SEND MESSAGE ERROR:",err)

res.status(500).json({
success:false,
message:"Send message error"
})

}

}


/* ===================================================== */
/* CREATE CHAT */
/* ===================================================== */

export const createChat = async(req:any,res:any)=>{

try{

const {businessId,workerId,jobId} = req.body

let chat = await Chat.findOne({
businessId,
workerId,
jobId
})

if(!chat){

chat = await Chat.create({

businessId,
workerId,
jobId

})

}

res.json({
success:true,
chat
})

}catch(err){

console.log("CREATE CHAT ERROR:",err)

res.status(500).json({
success:false,
message:"Create chat error"
})

}

}


/* ===================================================== */
/* CHAT INFO */
/* ===================================================== */

export const getChatInfo = async(req:any,res:any)=>{

try{

const { chatId } = req.params

const chat = await Chat.findById(chatId)
.populate("businessId","businessName")
.populate("workerId","fullName")
.populate("jobId","jobTitle")

res.json({
success:true,
chat
})

}catch(err){

console.log("CHAT INFO ERROR:",err)

res.status(500).json({
success:false,
message:"Chat info error"
})

}

}


/* ===================================================== */
/* MARK SEEN */
/* ===================================================== */

export const markSeen = async(req:any,res:any)=>{

try{

const { chatId,userId } = req.body

await Message.updateMany(

{
chatId:chatId,
senderId:{ $ne:new mongoose.Types.ObjectId(userId) },
seen:false
},

{
$set:{seen:true}
}

)

res.json({
success:true
})

}catch(err){

console.log("SEEN ERROR:",err)

res.status(500).json({
success:false,
message:"Seen update error"
})

}

}