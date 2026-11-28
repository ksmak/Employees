'use client'

import { SessionProvider } from "next-auth/react"
import { DictionaryProvider } from "./dictionary_provider"

export default function Provider({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider>
            <DictionaryProvider>
                {children}
            </DictionaryProvider>
        </SessionProvider>
    )
}