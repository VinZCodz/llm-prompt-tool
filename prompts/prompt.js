import Groq from "groq-sdk";
import fs from "fs/promises";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const instructions = await fs.readFile("FewShotPrompt.txt", "utf-8");

const main = async () => {
    return groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: instructions
            },
            {
                role: "user",
                content: `These headphone are very bad!`,
            },
        ],
        model: "openai/gpt-oss-20b",
        temperature: 1,
        top_p: 0,
        stop: null,
        max_completion_tokens: 100,
    });
}

const completion = await main();
console.log(completion.choices[0]?.message?.content);
