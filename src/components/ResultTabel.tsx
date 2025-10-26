"use client"
import React from 'react';
import { CombinedAnalysisResult } from '@/types/ai';

type Props = {
    result: CombinedAnalysisResult | null;
}

const AnalysisTable = ({ source, result }: { source: string; result: any }) => {
    if (!result) return null;
    return (
        <div className='bg-gray-200 p-4 rounded-md mb-4'>
            <h3 className='font-bold mb-3 text-lg'>{source} Analysis</h3>
            <div className='grid grid-cols-2 gap-4'>
                <div className='font-semibold'>Sentiment</div>
                <div>{result.sentiment}</div>
                <div className='font-semibold'>Summary</div>
                <div>{result.summary}</div>
                <div className='font-semibold'>Tags</div>
                <div>{result.tags.join(', ')}</div>
                <div className='font-semibold'>Priority</div>
                <div>{result.priority}</div>
            </div>
        </div>
    );
};

const ResultTabel = ({result}: Props) => {
    if(!result) return null;
    
    return (
        <div className='space-y-6'>
            <AnalysisTable source="Deepseek" result={result.deepseek} />
            <AnalysisTable source="Gemini" result={result.gemini} />
        </div>
    );
}

export default ResultTabel;