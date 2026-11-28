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
        <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/50">
            <div className="bg-white shadow-xl p-6 rounded-lg w-full max-w-sm">
                <h3 className="mb-4 font-bold text-sm">{`Найдено ${employees.length} записей`}</h3>
                <div className="flex flex-col text-sm">
                    <Link
                        className="hover:bg-gray-300 p-1 border-gray-400 border-t border-r border-l hover:cursor-pointer"
                        href={`/employees/${employees[0].id}`}
                    >
                        Просмотр/Редактирование
                    </Link>
                    <div
                        className="hover:bg-gray-300 p-1 border-gray-400 border-t border-r border-l hover:cursor-pointer"
                        onClick={() => { setState("sort"); setQueryModal(false); }}
                    >
                        Сортировка
                    </div>
                    <div
                        className="hover:bg-gray-300 p-1 border-gray-400 border-t border-r border-l hover:cursor-pointer"
                        onClick={() => { setState("table"); setQueryModal(false); }}
                    >
                        Вывод в Excel
                    </div>
                    <div
                        className="hover:bg-gray-300 p-1 border border-gray-400 hover:cursor-pointer"
                        onClick={() => { setState("search"); setQueryModal(false); }}
                    >
                        Закрыть
                    </div>
                </div>
            </div>
        </div>
    )
}