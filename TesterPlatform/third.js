import { OpenRouter } from '@openrouter/sdk';
import "dotenv/config"
import readlineSync from "readline-sync"
const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
//   httpReferer: '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
//   appTitle: '<YOUR_SITE_NAME>', // Optional. Site title for rankings on openrouter.ai.
});

// const completion = await client.chat.send({
//   chatRequest: {
//     model: '~openai/gpt-sol-latest',
//     messages: [
//       {
//         role: 'user',
//         content: 'Heloo kissa hooo bhai ',
//       },
//       {
//         role:'assistant',
//         content:""
//       }
//     ],
//   },
// });

// if (completion instanceof ReadableStream) {
//   throw new Error('Expected a non-streaming response');
// }

// console.log(completion.choices[0].message.content); 
const History=[];

async function chatApp(question)
{
    const completion = await client.chat.send({
  chatRequest: {
    model: '~openai/gpt-sol-latest',
    messages: [
        ...History,
        {
            role:"user",
            content:question
        }
    ],
  },
});

History.push({role:"user",content:question})
History.push({role:"assistant",content:completion.choices[0].message.content})

if (completion instanceof ReadableStream) {
  throw new Error('Expected a non-streaming response');
}

console.log(completion.choices[0].message.content); 
}


while(true)
{
  const question= readlineSync.question("Ask me anything")

  await chatApp(question);

}