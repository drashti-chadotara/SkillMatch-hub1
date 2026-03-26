import axios from "axios"
import { skillmatchKnowledge } from "../ai/skillmatchKnowledge"

export const askAI = async (req:any,res:any)=>{

try{

const { message } = req.body

const response = await axios.post(
"https://api.groq.com/openai/v1/chat/completions",
{
model:"llama-3.1-8b-instant",
messages:[
{
role:"system",
content:skillmatchKnowledge
},
{
role:"user",
content:message
}
]
},
{
headers:{
Authorization:`Bearer ${process.env.GROQ_API_KEY}`,
"Content-Type":"application/json"
}
}
)

const reply = response.data.choices[0].message.content

res.json({
success:true,
reply
})

}catch(err){

console.log("AI ERROR:",err)

res.status(500).json({
success:false,
message:"AI error"
})

}

}