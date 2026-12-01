import openRouter from "../config/openRouter.js";
//Ai ko message send karega and reply send
export const generateAIResponse =async({model,messages})=>{
  const completion=await openRouter.chat.send({
            chatRequest:{
                model,
                messages,
            }
         })

   const aiReply=completion.choices[0]?.message?.content;
   if(!aiReply)
   {
    throw new Error("Ai Response is empty")
   }


   const promptTokens=completion.usage?.promptTokens ?? 0;
   const completionTokens=completion.usage?.completionTokens ?? 0;

   return{
    aiReply,
    usage:{
     promptTokens,
     completionTokens,
     totalTokens: promptTokens+completionTokens,
    }
   }
}