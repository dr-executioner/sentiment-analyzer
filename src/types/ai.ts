export interface AIAnalysisResult {
    sentiment: 'positive' | 'negative' | 'neutral';
    summary: string;
    tags: string[];
    priority: 'P0' | 'P1' | 'P2';
}

export interface CombinedAnalysisResult {
    deepseek: AIAnalysisResult;
    gemini: AIAnalysisResult;
}