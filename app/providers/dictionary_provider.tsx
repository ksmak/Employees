'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Dictionaries } from '@/app/lib/types'
import { getAllDictionaries, getDictionary } from '@/app/lib/actions'

type DictionaryContextType = {
    data: Dictionaries | null
    isLoading: boolean
    error: string | null
}

const DictionaryContext = createContext<DictionaryContextType | undefined>(undefined)

export function DictionaryProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [data, setData] = useState<Dictionaries | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    async function load() {
        try {
            const dictionaries = await getAllDictionaries()
            setData(dictionaries)
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Неизвестная ошибка'
            )

        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        load()
    }, [])

    return (
        <DictionaryContext.Provider value={{ data, isLoading, error }} >
            {children}
        </DictionaryContext.Provider>
    )
}

export function useDictionaries() {
    const context = useContext(DictionaryContext)

    if (!context) {
        throw new Error('DictionaryProvider is missing')
    }

    return context
}