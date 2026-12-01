import User from "../model/userschema.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { signupschema,loginschema } from "../validator/uservalidator.js"
import Message from "../model/messageschema.js"
import Chat from "../model/chatschema.js"
import { redisClient } from "../config/redis.js"
//login function 
//logout function
const createToken=(id,email)=>{
  if(!process.env.JWT_SECRET)
  {
    throw new Error("JWT Secret key is missing")
  }


const token=jwt.sign({id,email},process.env.JWT_SECRET,{expiresIn:"2h"})
   return token;
}


const cookiesOption = {
  httpOnly:true,
  secure:false,
  maxAge:60*60*1000
}


export const signup=async(req,res)=>{
  try{
const result=signupschema.safeParse(req.body);
if(!result.success)
{
   return res.status(400).json({
    message:result.error.issues[0].message
   })
}
     const {name,age,email,password} =result.data;
   const user=await User.findOne({email});
   if(user)
   {
    return res.status(409).json({
      message:"Email ID alredy exist"
    })
   }
   
   const hashPassword=await bcrypt.hash(password,12)
 const userCreated=await User.create({
    name,
    age,
    email,
    password:hashPassword
   });
   //Token creation 
   //id ,email:payload
   const token=createToken(userCreated._id,email)
   res.cookie("token",token,cookiesOption)
   res.status(201).json({
    message:"User created Succesfully",
    name,
    age,
    email
   });


  }
  catch(err){
    console.log(err);
    res.status(500).json({
      message:"Internal server error"
    })
  }
}


export const  login=async(req,res)=>{
    try{
     const result=  loginschema.safeParse(req.body)  

    if(!result.success)
    {
      return res.status(400).json({
        message:result.error.issues[0].message
      })
    }
       const{email,password}=result.data;
       ///Verify the password
       console.log("email:",email);
      const existingUser=await User.findOne({email});
      if(!existingUser)
      {
       return  res.status(401).json({message :"Invalid Credentaial"})
      }
    const isMatch=await bcrypt.compare(password,existingUser.password)
    if(!isMatch)
    {
      return res.status(401).json({message:"Invalid Credentials"})
    }
    const token=createToken(existingUser._id,email);
    res.cookie("token",token,cookiesOption)
    res.status(200).json({
      message:"User logged in Succesfully",
      name:existingUser.name,
      age:existingUser.age,
      email:existingUser.email,
      usage:existingUser.usage
    });
    } 
    catch(err){
          console.log(err);
          res.status(500).json({
            message:"Internal Server Error"
          })
    } 

}


export const logout=async(req,res)=>{

      try{
        if(req.token)
        {
      const token=req.token;
      const payload=req.tokenPayload;

      const currentTime=Math.floor(Date.now()/1000);
      const remainingTime=payload.exp-currentTime;

      if(remainingTime>0)
      {
        await redisClient.set(
          `blocklist:${token}`,
          "blocked",
          {
            EX:remainingTime
          }
        )
      }
        }


    res.clearCookie("token",
      {
        httpOnly:true,
        secure:false,
      }
    )
    res.status(200).json({
      message:"User logout Successfully"
    })
  }
  catch(error){
    return res.status(500).json({
      message:"Internal Server Errror"
    })

  }
}


//profile ko sirf mein dekhu ar koi nahi 
//authentciated user:(wo srf apni hi profile ko access kar ) 
// export const profile=async(req,res)=>{
//     try{
//          const {email}=req.body;
//          if(!email)
//          {
//           res.status(400).json({
//             message:"Email is missing"
//           })
//          }
//        const existingUser=  user.findOne({email})
//        if(!existingUser)
//        {
//         res.status(401).json({message:"Invalid Email"})
//        }
//        res.status(200).json(
//         {
//           name:existingUser.name,
//           age:existingUser.age,
//           usage:existingUser.usage,
//           email:existingUser.email
//         }
//        )
//     }
//     catch(err){
//           console.log(err);
//           res.status(500).json({
//             message:"Internal Server Error"
//           })
//     }
// }
export const profile= async(req,res)=>{
  try{
     //profile ki information send karo
    res.status(200).json({
           name:req.user.name,
           age:req.user.age,
           usage:req.user.usage,
           email:req.user.email
    })
    }
  catch(err)
  {
     console.log(err);
     res.status(500).json({
      message:"Internal Server Error"
     })
  }
}


export const deleteAccount = async(req,res)=>{
try{
     //find all the chat id which belong to user
     const userId=req.user._id;
    //  const chats=await chat.find({userId}).select("_id");

    //  const chatIds= chats.map((chat)=> chat._id);
     //delete all the message which belong to the chatId
     await Message.deleteMany({
     userId
     })
     await Chat.deleteMany({
      userId
     })
     //delete all the chat id which belong to that user

     //delete user profile
     await User.deleteOne({
      _id:userId
     })

     res.clearCookie("token",{
      httpOnly:true,
      secure: false,
     })

     res.status(200).json({
      message:"Account Deleted Successfully"
     })
}
catch(err){
  res.status(500)({
    message:"Internal Server Error"
  })

}
}