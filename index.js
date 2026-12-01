import dotenv from "dotenv/config"
import express from "express"
import connectDB from "./config/database.js";
import {connectRedis} from "./config/redis.js"
import userRouter from "./routes/userRouter.js";
import messageRouter from "./routes/messagerouter.js";
import cookieParser from "cookie-parser";
import chatRouter from "./routes/chatrouter.js"

// dotenv.config();
const app=express()
app.use(express.json());
app.use(cookieParser());
app.use("/user",userRouter);
app.use("/msg",messageRouter);
app.use("/chat",chatRouter);

const startServer=async()=>{
    try{
        await connectDB();
        await connectRedis();
        app.listen(process.env.PORT,()=>{
            console.log(`Server has started listensing at port ${process.env.PORT}`);
        })
    }
    catch(err){
        console.log(err)
    }
}
startServer();