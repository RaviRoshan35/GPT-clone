
const response= await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer${process.env.OPENROUTER_API_KEY} ',
    // 'HTTP-Referer': '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
    // 'X-OpenRouter-Title': '<YOUR_SITE_NAME>', // Optional. Site title for rankings on openrouter.ai.
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: '~openai/gpt-sol-latest',
    messages: [
      {
        role: 'user',
        content: 'Helloo kisssi hoo aap',
      },
    ],
  }),
});

const result=response.json()
console.log(result);
console.log(result.choices[0].message.content)