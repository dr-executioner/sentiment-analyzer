"use client"


import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react";


type FormContextType = {
    text : string
    setText : Dispatch<SetStateAction<string>>
}
const FormContext = createContext<FormContextType | undefined>(undefined)

export function FormProvider({children}: {children: ReactNode}){
    
    const [text, setText] = useState("")
    return (
        <FormContext.Provider value={{text, setText}}>
            {children}
        </FormContext.Provider>
    )
}

export function useForm(){
    const ctx = useContext(FormContext)
    if(!ctx){
        throw new Error("useForm can only be used inside FOrmProvider")
    }

    return ctx
}