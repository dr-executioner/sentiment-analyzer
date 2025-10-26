import { GoogleGenAI } from "@google/genai";
import { AIAnalysisResult } from "../types/ai";

if (!process.env.GOOGLE_API_KEY) {
    throw new Error("GOOGLE_API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
});

export async function analyseTextWithGemini(text: string): Promise<AIAnalysisResult> {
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

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                thinkingConfig: {
                    thinkingBudget: 0, // Disables thinking
                },
            }
        });

        if (!response.text) {
            throw new Error("No response content received from Gemini");
        }

        try {
            // Extract JSON from potential markdown code blocks
            const jsonString = response.text.replace(/```json\n?|\n?```/g, '').trim();
            const result = JSON.parse(jsonString) as AIAnalysisResult;

            // Validate the response structure
            if (!result.sentiment || !result.summary || !Array.isArray(result.tags) || !result.priority) {
                throw new Error("Invalid response format from Gemini: Missing required fields");
            }

            return result;
        } catch (parseError) {
            if (parseError instanceof SyntaxError) {
                throw new Error(`Failed to parse Gemini response: Invalid JSON format. Raw response: ${response.text}`);
            }
            throw parseError;
        }
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        if (error instanceof Error) {
            if (error.message.includes("API key")) {
                throw new Error("Invalid or missing Google API key. Please check your environment variables");
            }
            throw new Error("Failed to analyze with Gemini: " + error.message);
        }
        throw new Error("Failed to analyze with Gemini");
    }
}