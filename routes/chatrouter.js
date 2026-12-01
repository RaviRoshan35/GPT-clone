
import express from "express"
import authUserMiddleware from "../middleware/authUserMiddleware.js";
import {getRecentChat, getSingleChat,createChat,deleteChat} from "../controllers/chatControler.js";
import authenticatedRateLimiter from "../middleware/authenticatedRateLimiter.js"
import loadUserMiddleware from "../middleware/loadUserMiddleware.js";
const chatRouter=express.Router();
chatRouter.use(authUserMiddleware)
chatRouter.use(authenticatedRateLimiter)
chatRouter.use(loadUserMiddleware)
//Get recent Chat:Top 20,getsinglechat,deletechat,createchat

chatRouter.post("/createChat",createChat)
chatRouter.get("/getRecentChat",getRecentChat);
chatRouter.get("/:chatId",getSingleChat);
chatRouter.delete("/:chatId",deleteChat);


export default chatRouter;
