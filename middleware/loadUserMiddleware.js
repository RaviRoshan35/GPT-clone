import User from "../model/userschema.js"

const loadUserMiddleware=async(req,res,next)=>{
    try{
        const existingUser=await User.findById(req.userId)

        if(!existingUser)
        {
            return res.status(404).json({
                message:"User Doesn't exists"
            })
        }

        req.user=existingUser;
        next();
    }
    catch(err)
    {
        console.log("Load User Error:",error);
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

export default loadUserMiddleware;