'use client'

import { useEmployeesStore } from "@/app/lib/stores";
import { QueryStateType } from "@/app/lib/types"
import Link from "next/link";

interface QueriesModalProps {
    setState: React.Dispatch<React.SetStateAction<QueryStateType>>,
    setQueryModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function QueryModal({
    setState,
    setQueryModal,
}: QueriesModalProps) {

    const employees = useEmployeesStore((state) => state.employees)
    const updateEmployees = useEmployeesStore((state) => state.updateEmployees)

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
                <h3 className="text-sm font-bold mb-4">{`Найдено ${employees.length} записей`}</h3>
                <div className="flex flex-col text-sm">
                    <Link
                        className="hover:bg-gray-300 hover:cursor-pointer p-1 border-t border-l border-r border-gray-400"
                        href={`/employees/${employees[0].id}`}
                    >
                        Просмотр/Редактирование
                    </Link>
                    <div
                        className="hover:bg-gray-300 hover:cursor-pointer p-1 border-t border-l border-r border-gray-400"
                        onClick={() => { setState("sort"); setQueryModal(false); }}
                    >
                        Сортировка
                    </div>
                    <div
                        className="hover:bg-gray-300 hover:cursor-pointer p-1 border-t border-l border-r border-gray-400"
                        onClick={() => { setState("table"); setQueryModal(false); }}
                    >
                        Вывод в Excel
                    </div>
                    <div
                        className="hover:bg-gray-300 hover:cursor-pointer p-1 border border-gray-400"
                        onClick={() => { updateEmployees([]); setQueryModal(false); }}
                    >
                        Закрыть
                    </div>
                </div>
            </div>
        </div>
    )
}