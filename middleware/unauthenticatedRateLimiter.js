import { redisClient } from "../config/redis.js";
const unauthenticatedRateLimiter=async(req,res,next)=>{
    try{
        const key=`rate-limit:ip:${req.ip}`

        const requestCount=await radisClient.incr(key);

        if(requestCount == 1)
        {
            await redisClient.expire(key,60);
        }

        if(requestCount>10)
        {
            const remainingTime=await redisClient.ttl(key)

            return res.status(429).json({
                message:"Too Many Request.try again after sometime "
            })
        }


        next();
    }

    catch(error){
     console.log("Unauthenticated rate limiter error:",error);


     //if radis error not to stop because its your error
     //error is like that not check rate limiter
     next()
    }
}

export default unauthenticatedRateLimiter;
