import OpenAI from "openai";
import { AIAnalysisResult } from "../types/ai";

if (!process.env.DEEPSEEK_API_KEY) {
    throw new Error("DEEPSEEK_API_KEY environment variable is not set");
}

const client = new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function analyseTextWithDeepseek(text: string): Promise<AIAnalysisResult> {
    try {
        const prompt = `
            Analyze the following text and return a JSON with keys:
            - sentiment : positive, negative, neutral
            - summary : 1-2 sentences summary
            - tags : an array of keywords
            - priority : P0, P1, P2 with P0 being the highest priority and P2 being the least
            
            Text:"${text}"
            Return strictly valid JSON
        `;

        const response = await client.chat.completions.create({
            model: "deepseek-chat",
            messages: [
                {
                    role: "system",
                    content: "You are an expert at sentiment analysis and text classification."
                },
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        if (!response.choices[0].message.content) {
            throw new Error("No response content received from Deepseek");
        }

        const result = JSON.parse(response.choices[0].message.content) as AIAnalysisResult;

        // Validate the response structure
        if (!result.sentiment || !result.summary || !Array.isArray(result.tags) || !result.priority) {
            throw new Error("Invalid response format from Deepseek");
        }

        return result;
    } catch (error) {
        console.error("Deepseek Analysis Error:", error);
        if (error instanceof Error) {
            if (error.message.includes("API key")) {
                throw new Error("Invalid or missing Deepseek API key. Please check your environment variables");
            }
            if (error.message.includes("Insufficient Balance")) {
                throw new Error(
                    "Insufficient balance in Deepseek account. Please:\n" +
                    "1. Check your account balance at https://platform.deepseek.com\n" +
                    "2. Add credits to your account if needed\n" +
                    "3. Verify your billing information is up to date"
                );
            }
            throw new Error("Failed to analyze with Deepseek: " + error.message);
        }
        throw new Error("Failed to analyze with Deepseek");
    }
}