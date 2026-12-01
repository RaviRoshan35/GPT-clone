import express from "express"
import authUserMiddleware from "../middleware/authUserMiddleware.js";
import { sendMessage,getMessage } from "../controllers/messagecontroller.js";
import authenticatedRateLimiter from "../middleware/authenticatedRateLimiter.js"
import tokenUsageMiddleware from "../middleware/tokenusageMiddleware.js";
import loadUserMiddleware from "../middleware/loadUserMiddleware.js";
const messageRouter=express.Router()
messageRouter.use(authUserMiddleware);
messageRouter.use(authenticatedRateLimiter)
//get message,sendmessage

messageRouter.post("/",tokenUsageMiddleware,loadUserMiddleware,sendMessage)
messageRouter.get("/:chatId",loadUserMiddleware,getMessage);
messageRouter.post("/:chatId",tokenUsageMiddleware,loadUserMiddleware,sendMessage)
export default messageRouter 