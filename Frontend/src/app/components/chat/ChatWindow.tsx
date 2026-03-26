import { useEffect, useState, useRef } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Send } from "lucide-react";
import { io, Socket } from "socket.io-client";

import BusinessNavbar from "../business/BusinessNavbar";
import WorkerNavbar from "../worker/WorkerNavbar";

const socket: Socket = io("http://localhost:5000");

export default function ChatWindow(){

const { id } = useParams();

const location = useLocation();

const role =
location.pathname.startsWith("/business")
? "business"
: "worker";

const user =
JSON.parse(localStorage.getItem(
role==="business"
? "businessData"
: "workerData"
) || "{}");

const userId = user?._id;

const [messages,setMessages] = useState<any[]>([]);
const [input,setInput] = useState("");
const [chatInfo,setChatInfo] = useState<any>(null);

const bottomRef = useRef<any>(null);


/* ================= JOIN CHAT ================= */

useEffect(()=>{

if(id){
socket.emit("joinChat",id);
}

},[id]);


/* ================= MARK SEEN ================= */

useEffect(()=>{

const markSeen = async()=>{

try{

await axios.post(
"http://localhost:5000/api/chat/seen",
{
chatId:id,
userId
}
);

/* update chatlist realtime */

socket.emit("messageSeen",id);

}catch(err){
console.log(err);
}

};

if(id && userId){
markSeen();
}

},[id,userId]);


/* ================= FETCH CHAT INFO ================= */

useEffect(()=>{

const fetchChatInfo = async()=>{

try{

const res =
await axios.get(
`http://localhost:5000/api/chat/info/${id}`
);

setChatInfo(res.data.chat);

}catch(err){
console.log(err);
}

};

if(id){
fetchChatInfo();
}

},[id]);


/* ================= FETCH MESSAGES ================= */

useEffect(()=>{

const fetchMessages = async()=>{

try{

const res =
await axios.get(
`http://localhost:5000/api/chat/messages/${id}`
);

setMessages(res.data.messages);

}catch(err){
console.log(err);
}

};

if(id){
fetchMessages();
}

},[id]);


/* ================= RECEIVE MESSAGE ================= */

useEffect(()=>{

const handleMessage=(msg:any)=>{

if(msg.chatId===id){
setMessages(prev=>[...prev,msg]);
}

};

socket.on("receiveMessage",handleMessage);

return ()=>{
socket.off("receiveMessage",handleMessage);
};

},[id]);


/* ================= AUTO SCROLL ================= */

useEffect(()=>{
bottomRef.current?.scrollIntoView({behavior:"smooth"});
},[messages]);


/* ================= SEND MESSAGE ================= */

const sendMessage = async()=>{

if(!input.trim()) return;

const msg={
chatId:id,
senderId:userId,
senderRole:role,
message:input
};

try{

await axios.post(
"http://localhost:5000/api/chat/send",
msg
);

/* send realtime */

socket.emit("sendMessage",msg);

/* show instantly */

setMessages(prev=>[...prev,msg]);

setInput("");

}catch(err){
console.log(err);
}

};


/* ================= UI ================= */

return(

<div className="h-screen flex flex-col bg-gray-100">

{role==="business"
? <BusinessNavbar/>
: <WorkerNavbar/>
}

<div className="flex flex-col flex-1 overflow-hidden">

{/* HEADER */}

<div className="bg-white border-b p-4 flex items-center gap-3">

<Link
to={`/${role}/chat`}
className="text-gray-600"
>
<ArrowLeft/>
</Link>

<div>

<h2 className="font-semibold">

{role==="worker"
? chatInfo?.businessId?.businessName
: chatInfo?.workerId?.fullName}

</h2>

<p className="text-sm text-gray-500">
{chatInfo?.jobId?.jobTitle}
</p>

</div>

</div>


{/* ================= MESSAGES ================= */}

<div className="flex-1 overflow-y-auto p-4 space-y-3">

{messages.map((msg:any)=>{

const isMe = msg.senderId?.toString() === userId?.toString();

return(

<div
key={msg._id || Math.random()}
className={`flex ${isMe?"justify-end":"justify-start"}`}
>

<div
className={`px-4 py-2 rounded-2xl max-w-xs ${
isMe
? "bg-green-500 text-white"
: "bg-white shadow"
}`}
>

{msg.message}

</div>

</div>

);

})}

<div ref={bottomRef}/>

</div>


{/* ================= INPUT ================= */}

<div className="bg-white border-t p-3 flex items-center gap-3">

<input
type="text"
value={input}
onChange={(e)=>setInput(e.target.value)}
onKeyDown={(e)=>{
if(e.key==="Enter") sendMessage();
}}
placeholder="Type a message..."
className="flex-1 border rounded-full px-4 py-2"
/>

<button
onClick={sendMessage}
className="bg-green-500 text-white p-2 rounded-full"
>
<Send size={18}/>
</button>

</div>

</div>

</div>

);

}