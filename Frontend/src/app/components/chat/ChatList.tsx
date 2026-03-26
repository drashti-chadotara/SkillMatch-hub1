import { useEffect, useState } from "react"
import axios from "axios"
import { Link, useLocation } from "react-router-dom"
import { io, Socket } from "socket.io-client"

import BusinessNavbar from "../business/BusinessNavbar"
import WorkerNavbar from "../worker/WorkerNavbar"

let socket: Socket

interface ChatType{
  _id:string
  jobId?:{ jobTitle:string }
  workerId?:{ fullName:string }
  businessId?:{ businessName:string }
  lastMessage?:string
  unread:number
}

export default function ChatList(){

const location = useLocation()

const role =
location.pathname.startsWith("/business")
? "business"
: "worker"

const user =
JSON.parse(localStorage.getItem(
role==="business"
? "businessData"
: "workerData"
) || "{}")

const userId = user?._id

const [chats,setChats] = useState<ChatType[]>([])
const [loading,setLoading] = useState(true)
const [filter,setFilter] = useState("all")

/* ================= FETCH CHAT LIST ================= */

const fetchChats = async()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/chat/list/${userId}/${role}`
)

setChats(res.data.chats || [])

}catch(err){
console.log(err)
}

setLoading(false)

}

/* ================= INITIAL LOAD ================= */

useEffect(()=>{

if(userId){
fetchChats()
}

},[userId])


/* ================= SOCKET ================= */

useEffect(()=>{

socket = io("http://localhost:5000")

socket.on("chatListUpdate",(data)=>{

setChats(prev=>{

return prev.map(chat=>{

if(chat._id===data.chatId){

return{
...chat,
lastMessage:data.message,
unread:chat.unread + 1
}

}

return chat

})

})

})

socket.on("chatSeen",(chatId)=>{

setChats(prev=>
prev.map(chat=>
chat._id===chatId
? {...chat, unread:0}
: chat
)
)

})

return ()=>{

socket.off("chatListUpdate")
socket.off("chatSeen")
socket.disconnect()

}

},[])

/* ================= FILTER ================= */

let filteredChats = chats

if(filter==="unread"){
filteredChats = chats.filter(c=>c.unread>0)
}

/* ================= UI ================= */

return(

<div className="min-h-screen flex flex-col bg-gray-100">

{role==="business"
? <BusinessNavbar/>
: <WorkerNavbar/>
}

<div className="flex-1 max-w-4xl mx-auto w-full bg-white shadow rounded-lg overflow-hidden">

{/* HEADER */}

<div className="px-6 py-4 border-b bg-gray-50">
<h2 className="text-lg font-semibold">Chats</h2>
</div>

{/* TABS */}

<div className="flex border-b">

<button
onClick={()=>setFilter("all")}
className={`flex-1 py-2 text-sm ${
filter==="all"
? "border-b-2 border-green-500 text-green-600 font-medium"
: "text-gray-500"
}`}
>
All
</button>

<button
onClick={()=>setFilter("unread")}
className={`flex-1 py-2 text-sm ${
filter==="unread"
? "border-b-2 border-green-500 text-green-600 font-medium"
: "text-gray-500"
}`}
>
Unread
</button>

<button
onClick={()=>setFilter("suggested")}
className={`flex-1 py-2 text-sm ${
filter==="suggested"
? "border-b-2 border-green-500 text-green-600 font-medium"
: "text-gray-500"
}`}
>
Suggested
</button>

</div>

{/* CHAT LIST */}

{loading &&(
<p className="p-6 text-gray-500">Loading chats...</p>
)}

{!loading && filteredChats.length===0 && filter!=="suggested" &&(
<p className="p-6 text-gray-500">No chats yet</p>
)}

{/* SUGGESTED */}

{filter==="suggested" &&(
<p className="p-6 text-gray-500">
Suggested chats will appear here
</p>
)}

{/* NORMAL CHATS */}

{filter!=="suggested" && filteredChats.map(chat=>{

const name =
role==="business"
? chat.workerId?.fullName
: chat.businessId?.businessName

return(

<Link
key={chat._id}
to={`/${role}/chat/${chat._id}`}
className={`flex items-center gap-4 px-6 py-4 border-b hover:bg-gray-50 ${
chat.unread>0 ? "bg-green-50" : ""
}`}
>

<div className="w-11 h-11 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold">
{name?.charAt(0)}
</div>

<div className="flex-1">

<div className="flex justify-between">

<p className="font-medium">{name}</p>

{chat.unread>0 &&(
<span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
{chat.unread}
</span>
)}

</div>

<p className="text-sm text-gray-500 truncate">
{chat.lastMessage || "Start conversation"}
</p>

</div>

</Link>

)

})}

</div>

</div>

)

}