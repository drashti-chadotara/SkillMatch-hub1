import { Router } from "express"

import {

getChatList,
getMessages,
sendMessage,
getChatSuggestions,
createChat,
getChatInfo,
markSeen

} from "../controllers/chat.controller"

const router = Router()

router.get("/list/:userId/:role",getChatList)

router.get("/messages/:chatId",getMessages)

router.post("/send",sendMessage)

router.get("/suggestions/:userId/:role",getChatSuggestions)

router.post("/create",createChat)

router.get("/info/:chatId",getChatInfo)

router.post("/seen",markSeen)

export default router