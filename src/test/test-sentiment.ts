import dotenv from 'dotenv';
dotenv.config({ path: '.env' });

import { AnalyseSentiment } from '../actions/sentimntAnalysis';

async function testCombinedAnalysis() {
    try {
        console.log('Testing Combined Sentiment Analysis...\n');
        
        const result = await AnalyseSentiment(
            "This product exceeded my expectations! The customer service was outstanding, and delivery was prompt. I highly recommend it."
        );

        console.log('Deepseek Analysis:', JSON.stringify(result.deepseek, null, 2));
        console.log('\nGemini Analysis:', JSON.stringify(result.gemini, null, 2));
    } catch (error) {
        console.error('\nTest failed:', error instanceof Error ? error.message : "Unknown error");
    }
}

testCombinedAnalysis();