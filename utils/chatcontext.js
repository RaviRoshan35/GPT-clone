const SYSTEM_PROMPT=
`You are a helpful Ai assistant.
Answer the user's question clearly and accurately.
If the user asks for code,provide clean and practical code.
If the user asks for explanation, explain in asimple and structured way.
If you are unsure, say that you are unsure instead of gussing.
Don't use abusive language,if user ask question related to something which 
can harm other,dont answer it.
`
export const buildMessagesForAi=({chat,oldMessage,currentMessage})=>{
    const message=[
        {
            role:"system",
            content:SYSTEM_PROMPT,
        },

    ]
    if(chat.summary && chat.summary.trim() !=="")
    {
        message.push({
            role:"system",
            content:`Previous conversation summary:\n${chat.summary}`
        })
    }

    for (const msg of oldMessage)
    {
        message:push({
            role:msg.role,
            content:msg.content,
        })
    }
    message.push({
        role:"user",
        content: currentMessage,
    })

    return message;
}