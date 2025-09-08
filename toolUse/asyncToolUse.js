import Groq from "groq-sdk";
import { tools, availableFunctions } from './toolsHelper.js';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const invokeLLM = async () =>
    await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: messages,
        tools: tools,
        temperature: 0.5,
        tool_choice: "auto",
        max_completion_tokens: 4096
    });


const messages = [
    { "role": "system", "content": "You are a helpful weather assistant." },
    { "role": "user", "content": "What's the weather and temperature like in New York and London? Respond with one sentence for each city. Use tools to get the current weather and temperature." },
];

const runWeatherAssistant = async () => {
    try {
        const response = await invokeLLM();

        const responseMessage = response.choices[0].message;
        const toolCalls = responseMessage.tool_calls || [];

        messages.push(responseMessage);

        //Boiler Plate for tool calling. 
        for (const toolCall of toolCalls) {
            const functionName = toolCall.function.name;
            const functionToCall = availableFunctions[functionName];
            const functionArgs = JSON.parse(toolCall.function.arguments);
            const functionResponse = await functionToCall?.(functionArgs.location);

            //Boiler Plate for passing back. 
            if (functionResponse) {
                messages.push({
                    role: "tool",
                    content: functionResponse,
                    tool_call_id: toolCall.id,
                });
            }
        }

        //Boiler Plate for passing back. 
        const finalResponse = await invokeLLM();

        return finalResponse.choices[0].message.content;
    } catch (error) {
        console.error("An error occurred:", error);
        throw error;
    }
};

runWeatherAssistant()
    .then(result => {
        console.log("Final result:", result);
    })
    .catch(error => {
        console.error("Error in main execution:", error);
    });