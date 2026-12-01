import Chat from "../model/chatschema.js"
import Messgae from "../model/messageschema.js"
import User from "../model/userschema.js";
import { generateAIResponse } from "./openrouterservice.js";

const SUMMARY_CHUNK_SIZE = 20;

export const updateSummaryIfNeeded = async (chatId)=>{
    const chat = await Chat.findById(chatId)
    if(!chat) return;
    

    const unsummarizedCount=
    chat.messageCount-chat.summarizedTillMessageNumber;
     if(unsummarizedCount< SUMMARY_CHUNK_SIZE)
     {
        return;
     }

     const messageToSummarize= await message.find({
     chatId:chat._id,
     })
     .sort({createdAt:1})
     .skip(chat.summarizedTillMessageNumber)
     .limit(SUMMARY_CHUNK_SIZE);


     if(messageToSummarize.length ===0)
        return;



     const summaryMessage=[
        {
            role:'system',
            content:"Summarize the conversation. Keep important context,user goals,decision,and unresolved doubts.Do not add extra information"
        },
        {
            role:"user",
            content:`Previous summary:${chat.summary || "No previous summary yet"}`
        },
        {
            ...messageToSummarize.map((msg)=>({
            role:msg.role,
            content:msg.content

            }))
        },
        {
            role:"user",
            content:"Summarize the above convertion"
        }
     ];

     const {aiReply,usage}=await generateAIResponse({
        model:chat.model,
        message:summaryMessage,
     });

     chat.summary = aiReply;
     chat.summaryUpdatedAt= new Date();
     chat.summarizedTillMessageNumber += messageToSummarize.length;


     chat.usage.promptTokens+=usage.promptTokens;
     chat.usage.completionTokens+=usage.completionTokens;
     chat.usage.totalTokens+=usage.totalTokens;


     await chat.save();

     const user=await user.findById(chat.userId);


     if(user)
     {
        user.usage.tokenUsed+=usage.totalTokens;
        user.usage.totalTokensUsed+=usage.totalTokens;
         await user.save()
     }



}