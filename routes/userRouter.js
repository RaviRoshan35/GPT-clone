import express from "express"
import { login,signup,profile,logout,deleteAccount } from "../controllers/userControler.js";
import authUserMiddleware from "../middleware/authUserMiddleware.js";
import unauthenticatedRateLimiter from "../middleware/unauthenticatedRateLimiter.js"
import authenticatedRateLimiter from "../middleware/authenticatedRateLimiter.js"
import loadUserMiddleware from "../middleware/loadUserMiddleware.js";

const userRouter=express.Router();
//login,logout,signup,profile
userRouter.post("/login",unauthenticatedRateLimiter,login); //Unauthentication user
userRouter.post("/logout",authUserMiddleware,authenticatedRateLimiter,logout);//Unauthentication user
userRouter.post("/signup",unauthenticatedRateLimiter,signup);//Unauthentication user
userRouter.get("/profile",authUserMiddleware,authenticatedRateLimiter,loadUserMiddleware,profile);
userRouter.delete("/delete",authUserMiddleware,authenticatedRateLimiter,loadUserMiddleware,deleteAccount);
export default userRouter;