'use client'

import { createQuery, deleteQuery, getQuery } from "@/app/lib/actions"
import { useEmployeesStore } from "@/app/lib/stores"
import { QueryType } from "@/app/lib/types"
import clsx from "clsx"
import { useState } from "react"

interface QueryListModalProps {
    queries: QueryType[],
    isNew: boolean,
    setMessage: React.Dispatch<React.SetStateAction<string>>,
    setQueryListModal: React.Dispatch<React.SetStateAction<boolean>>
}

export default function QueryListModal({
    queries,
    isNew,
    setMessage,
    setQueryListModal,
}: QueryListModalProps) {

    const [name, setName] = useState<string>('')
    const [query, setQuery] = useState<{ data: QueryType, index: number }>({
        data: {
            id: 0,
            name: '',
            conditions: '',
            sortFields: '',
            tableFields: '',
        },
        index: 0
    })
    const conditions = useEmployeesStore((state) => state.conditions)
    const sortFields = useEmployeesStore((state) => state.sortFields)
    const tableFields = useEmployeesStore((state) => state.tableFields)
    const updateConditions = useEmployeesStore((state) => state.updateConditions)
    const updateSortFields = useEmployeesStore((state) => state.updateSortFields)
    const updateTableFields = useEmployeesStore((state) => state.updateTableFields)

    const saveQuery = async () => {
        const result = await createQuery(
            name,
            conditions,
            sortFields,
            tableFields,
        )

        if (!result?.error) {
            setMessage(`При сохранении запроса возникла ошибка!\n${result?.error}`)
        }

        setQueryListModal(false)
    }

    const openQuery = async (id: number) => {
        const result = await getQuery(id)

        if (!result.error) {
            setMessage(`При открытии запроса возникла ошибка!\n${result.error}`)
        }

        try {
            updateConditions(JSON.parse(result.query?.conditions || '[]'))
            updateSortFields(JSON.parse(result.query?.sortFields || '[]'))
            updateTableFields(JSON.parse(result.query?.tableFields || '[]'))
        } catch {
            setMessage("Ошибка! Невозможно прочитать запрос.")
        }
    }

    const removeQuery = async (id: number) => {
        const result = await deleteQuery(id)

        if (!result?.error) {
            setMessage(`При удалении запроса возникла ошибка!\n${result?.error}`)
        }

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
                    : <ul className="h-24 overflow-y-auto flex flex-col text-sm">
                        {queries.map((item, index) => (
                            <li
                                key={item.id}
                                className={clsx("hover:bg-gray-300 hover:cursor-pointer p-1 border-t border-l border-r border-gray-400",
                                    { "bg-gray-300": item.id === index },
                                )}
                                onClick={() => setQuery({ data: item, index })}
                            >
                                {item.name}
                            </li>
                        ))}
                    </ul>}
                <div className='flex flex-row gap-3 items-center justify-center'>
                    <button
                        onClick={saveQuery}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                        disabled={!name}
                        hidden={!isNew}
                    >
                        Сохранить
                    </button>
                    <button
                        onClick={() => openQuery(query.data.id)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                        disabled={query.index < 0}
                        hidden={isNew}
                    >
                        Открыть
                    </button>
                    <button
                        onClick={() => removeQuery(query.data.id)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                        disabled={query.index < 0}
                        hidden={isNew}
                    >
                        Удалить
                    </button>
                    <button
                        onClick={() => setQueryListModal(false)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                    >
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    )
}