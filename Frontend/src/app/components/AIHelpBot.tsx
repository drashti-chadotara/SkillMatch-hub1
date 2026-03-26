import { useState, useRef, useEffect } from "react"
import axios from "axios"
import { MessageCircle, X, Send, Sparkles } from "lucide-react"

export default function AIHelpBot(){

const [isOpen,setIsOpen] = useState(false)

const [messages,setMessages] = useState<any[]>([
{
id:1,
type:"bot",
text:"Hi 👋 I'm your AI assistant. How can I help you?"
}
])

const [inputMessage,setInputMessage] = useState("")
const [loading,setLoading] = useState(false)

const bottomRef = useRef<any>(null)

/* ================= AUTO SCROLL ================= */

useEffect(()=>{

bottomRef.current?.scrollIntoView({
behavior:"smooth"
})

},[messages])

/* ================= SEND MESSAGE ================= */

const handleSendMessage = async()=>{

if(!inputMessage.trim()) return

const userText = inputMessage

const userMsg = {
id:Date.now(),
type:"user",
text:userText
}

setMessages(prev=>[...prev,userMsg])
setInputMessage("")
setLoading(true)

try{

const res = await axios.post(
"http://localhost:5000/api/ai/ask",
{
message:userText
}
)

const botMsg = {
id:Date.now()+1,
type:"bot",
text:res.data.reply || "I couldn't understand that."
}

setMessages(prev=>[...prev,botMsg])

}catch(err){

const errorMsg = {
id:Date.now()+2,
type:"bot",
text:"⚠️ AI is currently unavailable."
}

setMessages(prev=>[...prev,errorMsg])

}

setLoading(false)

}

/* ================= UI ================= */

return(

<>

{/* Floating Button */}

{!isOpen &&(

<button
onClick={()=>setIsOpen(true)}
className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition"
>

<MessageCircle className="w-8 h-8"/>

</button>

)}

{/* Chat Window */}

{isOpen &&(

<div className="fixed bottom-5 right-5 w-[95%] max-w-[420px] h-[75vh] max-h-[650px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
    
    {/* Header */}

<div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex justify-between items-center">

<div className="flex items-center gap-2">

<Sparkles className="text-white w-5 h-5"/>

<h3 className="text-white font-bold">
AI Help Assistant
</h3>

</div>

<button onClick={()=>setIsOpen(false)}>
<X className="text-white"/>
</button>

</div>

{/* Messages */}

<div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 max-h-full">

{messages.map(msg=>(

<div
key={msg.id}
className={`flex ${
msg.type==="user"
? "justify-end"
: "justify-start"
}`}
>

<div
className={`px-4 py-2 rounded-xl max-w-[85%] whitespace-pre-wrap break-words ${
msg.type==="user"
? "bg-purple-500 text-white"
: "bg-white shadow"
}`}
>

{msg.text}

</div>

</div>

))}

{/* Typing indicator */}

{loading &&(

<div className="text-sm text-gray-400">
AI is typing...
</div>

)}

<div ref={bottomRef}></div>

</div>

{/* Input */}

<div className="p-4 border-t flex gap-2">

<textarea
value={inputMessage}
onChange={(e)=>setInputMessage(e.target.value)}
onKeyDown={(e)=>{
if(e.key==="Enter" && !e.shiftKey){
e.preventDefault()
handleSendMessage()
}
}}
rows={1}
className="flex-1 border rounded-lg px-3 py-2 resize-none max-h-[120px] overflow-y-auto outline-none"
placeholder="Ask anything..."
/>

<button
onClick={handleSendMessage}
className="bg-purple-500 text-white p-2 rounded-lg hover:bg-purple-600 transition"
>

<Send/>

</button>

</div>

</div>

)}

</>

)

}