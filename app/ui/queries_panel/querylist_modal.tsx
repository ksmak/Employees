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
        let newQuery = query
        newQuery.name = name
        updateQuery(newQuery)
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
        <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/50">
            <div className="bg-white shadow-xl p-6 rounded-lg w-full max-w-sm">
                <h3 className="mb-4 font-bold text-sm">Запросы</h3>
                {isNew ? <div>
                    <input
                        className="mb-3 p-1 border border-gray-300 rounded-sm focus:outline-none w-full text-blue-600 text-xs"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                    : <ul className="flex flex-col border border-gray-400 h-24 overflow-y-auto text-sm">
                        {queries.map((item, index) => (
                            <li
                                key={item.id}
                                className={clsx("hover:bg-gray-300 p-1 border-gray-400 border-t text-xs hover:cursor-pointer",
                                    { "bg-gray-400": queryIndex === index },
                                )}
                                onClick={() => setQueryIndex(index)}
                            >
                                {item.name}
                            </li>
                        ))}
                    </ul>}
                <div className='flex flex-row justify-center items-center gap-3 mt-2'>
                    <button
                        onClick={saveQuery}
                        className="bg-gray-300 hover:bg-gray-400 px-2 py-1 rounded-sm text-xs hover:cursor-pointer"
                        disabled={!name}
                        hidden={!isNew}
                    >
                        Сохранить
                    </button>
                    <button
                        onClick={() => openQuery(queryIndex)}
                        className="bg-gray-300 hover:bg-gray-400 px-2 py-1 rounded-sm text-xs hover:cursor-pointer"
                        // disabled={query.index <= 0}
                        hidden={isNew}
                    >
                        Открыть
                    </button>
                    <button
                        onClick={() => setQueryListModal(false)}
                        className="bg-gray-300 hover:bg-gray-400 px-2 py-1 rounded-sm text-xs hover:cursor-pointer"
                    >
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    )
}