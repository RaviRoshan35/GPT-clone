import mongoose from "mongoose";
const userschema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,  
            minlength:3,
            maxLength:30
        },
        age:{
           type:Number,
           min:10,
           max:100
        },
        email:{
            type:String,
            required:true,
            unique:true,
        },
        password:{
            type:String,
            required:true,
        },
 

        rateLimit:{
            totalLimit:{
                type:Number,
                default:0
            }
        },
        usage:{
            tokenUsed:{
                type:Number,
                default:0,
            },
            tokenLimit:{
                type:Number,
                default:10000,
            },
            resetAt:{
                type:Date,
                default:()=>new Date(Date.now()+5*60*60*1000)

            },
            toolTokenUsed:{ ///Store in Data base
                type:Number,
                default:0,
            }
        }
    },{timestamps:true}
)

const User=mongoose.model("user",userschema);
export default User;