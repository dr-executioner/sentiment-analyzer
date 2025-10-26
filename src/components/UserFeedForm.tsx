"use client"
import { useForm } from '@/context/FormContext'
import React, { useState } from 'react'
import ResultTabel from './ResultTabel'
import { AnalyseSentiment } from '@/actions/sentimntAnalysis'

type Props = {}

const UserFeedForm = (props: Props) => {
    const { text, setText } = useForm()
const [result, setResult] = useState<any>(null);
const [error, setError] = useState<string | null>(null);
const [isLoading, setIsLoading] = useState(false);

function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setText(value);
    setError(null);
}

async function handleSubmit() {
    if (!text) {
        setError("Please enter some text to analyze");
        return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
        const data = await AnalyseSentiment(text);
        setResult(data);
    } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to analyze text");
        setResult(null);
    } finally {
        setIsLoading(false);
    }
}



    console.log("Text:", text)
    return (
    <div className='bg-slate-400 border border-2 p-4 rounded-md flex flex-col gap-6'>
        <input
            type="text"
            name="user-feedback"
            id="user-feedback"
            onChange={handleChange}
            className='px-4 py-2 font-md text-black rounded-md'
            placeholder="Enter your feedback..."
            disabled={isLoading}
        />
        {error && <div className="text-red-700 bg-red-100 p-2 rounded-md">{error}</div>}
        <button
            className='bg-red-500 text-white px-4 py-2 font-md w-fit rounded-md disabled:bg-gray-400'
            onClick={handleSubmit}
            disabled={isLoading || !text}
        >
            {isLoading ? 'Analyzing...' : 'Submit'}
        </button>
        {result && <ResultTabel result={result}/>}
    </div>
  )
}

export default UserFeedForm