'use client'

import { getEmployeesByQuery } from "@/app/lib/actions"
import { generateSQL } from "@/app/lib/config"
import { useEmployeesStore } from "@/app/lib/stores"
import { QueryStateType } from "@/app/lib/types"

interface ButtonsProps {
    setMessage: React.Dispatch<React.SetStateAction<string>>,
    state: QueryStateType,
    setState: React.Dispatch<React.SetStateAction<QueryStateType>>,
    setIsNewQuery: React.Dispatch<React.SetStateAction<boolean>>,
    setQueryModal: React.Dispatch<React.SetStateAction<boolean>>,
    setQueryListModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function Buttons({
    setMessage,
    state,
    setState,
    setIsNewQuery,
    setQueryModal,
    setQueryListModal,
}: ButtonsProps) {

    const conditions = useEmployeesStore((state) => state.conditions)
    const updateEmployees = useEmployeesStore((state) => state.updateEmployees)
    const updateCurrent = useEmployeesStore((state) => state.updateCurrent)
    const updateLastLink = useEmployeesStore((state) => state.updateLastLink)

    async function runSQL() {
        const sql = generateSQL(conditions)

        if (!conditions.length) {
            setMessage('Запрос пустой!')
            return
        }

        const result = await getEmployeesByQuery(sql)

        if (result.error) {
            setMessage(`${result.error}\n "${sql}"`)
            return
        }


        if (result.employees && result.employees.length > 0) {
            updateEmployees(result.employees)
            updateCurrent(0)
            updateLastLink('/queries')
            setQueryModal(true)
        } else {
            setMessage(`Найдено 0 записей`)
        }


    }

    return (
        <div >
            {state === "search"
                ? <div className="flex flex-row gap-3 border border-gray-300 p-2 bg-white">
                    <button
                        className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                        onClick={() => runSQL()}
                    >
                        Выполнить
                    </button>
                    <button
                        className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                        onClick={() => { setIsNewQuery(false); setQueryListModal(true) }}
                    >
                        Открыть запрос
                    </button>
                    <button
                        className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                        onClick={() => { setIsNewQuery(true); setQueryListModal(true) }}
                    >
                        Сохранить запрос
                    </button>
                </div>
                : state === "sort"
                    ? <div className="flex flex-row gap-3 border border-gray-300 p-2 bg-white">
                        <button
                            className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                        >
                            Сортировать
                        </button>
                        <button
                            className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                            onClick={() => setState("search")}
                        >
                            Отмена
                        </button>
                    </div>
                    : state === "table"
                        ? <div className="flex flex-row gap-3 border border-gray-300 p-2 bg-white">
                            <button
                                className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                            >
                                Экспортировать в Excel
                            </button>
                            <button
                                className="px-2 py-1 bg-gray-200 border border-gray-300 rounded-xs text-xs hover:cursorpointer hover:bg-gray-300"
                                onClick={() => setState("search")}
                            >
                                Отмена
                            </button>
                        </div>
                        : null
            }
        </div>
    )
}