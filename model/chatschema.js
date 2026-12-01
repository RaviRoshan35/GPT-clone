import mongoose, { mongo } from "mongoose";
const chatschema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true,
    },
    topic:{
        type:String,
        default:"New Chat"
    },
    model:{
        type:String,
        required:true,
    },
    summary:{
        type:String,
        default:"",
    },
    summaryupdatedAt:{
        type:Date,
        defult:null,
    },
    summarizedTillMessageNumber:{
        type:Number,
        default:0
    },
    messageCount:{
        type:Number,
        default:0
    },
    usage:{
        promptTokens:{
            type:Number,
            default:0,
        },
        completionTokens:{
            type:Number,
            default:0
        }
    }
},{timestamps:true});
chatschema.index({userId:1 ,updatedAt:-1});
const chat=mongoose.model("chat",chatschema);
export default chat;