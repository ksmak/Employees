'use client'

import { updateQueryItem, getQueries, getQueryItem } from "@/app/lib/actions"
import { useEmployeesStore } from "@/app/lib/stores"
import { QueryType } from "@/app/lib/types"
import clsx from "clsx"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface QueryListModalProps {
    isNew: boolean,
    setMessage: React.Dispatch<React.SetStateAction<string>>,
    setQueryListModal: React.Dispatch<React.SetStateAction<boolean>>
}

export default function QueryListModal({
    isNew,
    setMessage,
    setQueryListModal,
}: QueryListModalProps) {

    const router = useRouter()
    const [queries, setQueries] = useState<QueryType[]>([])
    const [queryIndex, setQueryIndex] = useState<number>(0)
    const [name, setName] = useState<string>('')
    const query = useEmployeesStore((state) => state.query)
    const updateQuery = useEmployeesStore((state) => state.updateQuery)

    useEffect(() => {
        if (!isNew) {
            getAllQueries()
        }
        setName(query.name)
    }, [])

    const getAllQueries = async () => {
        const result = await getQueries()

        if (result?.error) {
            setMessage(`При получении списка запросов возникла ошибка!\n${result?.error}`)
            setQueryListModal(false)
            return
        }

        setQueries(result.queries || [])
    }

    const saveQuery = async () => {
        updateQuery({ ...query, name: name })
        const result = await updateQueryItem(query)

        if (result?.error) {
            setMessage(`При сохранении запроса возникла ошибка!\n${result?.error}`)
        }

        setQueryListModal(false)
        router.push(`/queries?id=${result.data?.id}`)
    }

    const openQuery = async (index: number) => {
        setQueryListModal(false)
        // updateQuery(queries[index])
        router.push(`/queries?id=${queries[index].id}`)
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
                <h3 className="text-sm font-bold mb-4">Запросы</h3>
                {isNew ? <div>
                    <input
                        className="w-full text-xs mb-3 border border-gray-300 rounded-sm p-1 focus:outline-none text-blue-600"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                    : <ul className="h-24 overflow-y-auto flex flex-col text-sm border border-gray-400">
                        {queries.map((item, index) => (
                            <li
                                key={item.id}
                                className={clsx("text-xs hover:bg-gray-300 hover:cursor-pointer p-1 border-t border-gray-400",
                                    { "bg-gray-400": queryIndex === index },
                                )}
                                onClick={() => setQueryIndex(index)}
                            >
                                {item.name}
                            </li>
                        ))}
                    </ul>}
                <div className='flex flex-row gap-3 items-center justify-center mt-2'>
                    <button
                        onClick={saveQuery}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs hover:cursor-pointer hover:bg-gray-400"
                        disabled={!name}
                        hidden={!isNew}
                    >
                        Сохранить
                    </button>
                    <button
                        onClick={() => openQuery(queryIndex)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs hover:cursor-pointer hover:bg-gray-400"
                        // disabled={query.index <= 0}
                        hidden={isNew}
                    >
                        Открыть
                    </button>
                    <button
                        onClick={() => setQueryListModal(false)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs hover:cursor-pointer hover:bg-gray-400"
                    >
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    )
}