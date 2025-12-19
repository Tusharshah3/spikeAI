
const OpenAI = require('openai');
require('dotenv').config();
const apiKey = process.env.LITELLM_API_KEY ; 

const client = new OpenAI({
    apiKey: apiKey,
    baseURL: "http://3.110.18.218" 
});

async function callLLM(messages, jsonMode = false) {
    try {
        const response = await client.chat.completions.create({
            model: "gemini-2.5-pro",
            messages: messages,
            response_format: jsonMode ? { type: "json_object" } : { type: "text" }
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error("LLM Error:", error);
        throw error;
    }
}
module.exports = { callLLM };