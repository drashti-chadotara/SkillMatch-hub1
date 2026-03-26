import dotenv from "dotenv";
dotenv.config();

import http from "http";
import { Server } from "socket.io";

import app from "./app";
import connectDB from "./config/db";

connectDB();

const PORT = 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET","POST"]
  }
});

io.on("connection",(socket)=>{

console.log("User connected:",socket.id);

/* JOIN CHAT */

socket.on("joinChat",(chatId:string)=>{
socket.join(chatId);
});

/* SEND MESSAGE */

socket.on("sendMessage",(data)=>{

const {chatId,message,senderId}=data;

const msgData={
chatId,
message,
senderId,
time:new Date()
};

/* SEND TO OTHER USER ONLY */

socket.to(chatId).emit("receiveMessage",msgData);

/* UPDATE CHAT LIST */

io.emit("chatListUpdate",{
chatId,
message
});

});

/* SEEN */

socket.on("messageSeen",(chatId)=>{
io.emit("chatSeen",chatId);
});

socket.on("disconnect",()=>{
console.log("User disconnected");
});

});

server.listen(PORT,()=>{
console.log("🚀 Server running on 5000");
});