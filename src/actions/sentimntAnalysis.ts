"use server"

import { analyseTextWithDeepseek } from "../lib/deepseek"
import { analyseTextWithGemini } from "../lib/gemini"
import { AIAnalysisResult, CombinedAnalysisResult } from "../types/ai"

export async function AnalyseSentiment(text: string): Promise<CombinedAnalysisResult> {
    if (!text) {
        throw new Error("No text provided");
    }

    // Initialize results
    let deepseekResult: AIAnalysisResult | null = null;
    let geminiResult: AIAnalysisResult | null = null;
    let errors: string[] = [];

    // Run both analyses and catch individual failures
    try {
        deepseekResult = await analyseTextWithDeepseek(text);
    } catch (error) {
        console.error("Deepseek Analysis Error:", error);
        errors.push(error instanceof Error ? error.message : "Deepseek analysis failed");
    }

    try {
        geminiResult = await analyseTextWithGemini(text);
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        errors.push(error instanceof Error ? error.message : "Gemini analysis failed");
    }

    // If both analyses failed, throw error with details
    if (!deepseekResult && !geminiResult) {
        throw new Error(`All analyses failed:\n${errors.join("\n")}`);
    }

    return {
        deepseek: deepseekResult || {
            sentiment: "neutral",
            summary: "Analysis failed",
            tags: ["error"],
            priority: "P2"
        },
        gemini: geminiResult || {
            sentiment: "neutral",
            summary: "Analysis failed",
            tags: ["error"],
            priority: "P2"
        }
    };
}