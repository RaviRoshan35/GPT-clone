import {OpenRouter} from "@openrouter/sdk"
if(!process.env.OPEN_ROUTER_API_KEY)
{
    throw new Error("open Router Api key is missing")
}

const openRouter=new OpenRouter({
    apiKey: process.env.OPEN_ROUTER_API_KEY
})


export default openRouter