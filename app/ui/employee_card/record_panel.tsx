'use client'

import { useEmployeesStore } from "@/app/lib/stores";
import { useRouter } from "next/navigation";
import { LuChevronLeft } from "react-icons/lu";
import { LuChevronRight } from "react-icons/lu";
import { LuChevronsLeft } from "react-icons/lu";
import { LuChevronsRight } from "react-icons/lu";

export default function RecordPanel() {
    const router = useRouter()
    const employees = useEmployeesStore((state) => state.employees)
    const current = useEmployeesStore((state) => state.current)
    const updateCurrent = useEmployeesStore((state) => state.updateCurrent)
    const first = 0
    const last = employees.length - 1
    const prev = current <= 0 ? 0 : current - 1
    const next = current >= employees.length - 1 ? employees.length - 1 : current + 1

    return (
        <div className="flex flex-row gap-3 items-center">
            <button
                className="border border-gray-400 hover:cursor-pointer hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => { router.push(`/employees/${employees[first].id}`); updateCurrent(first); }}
            >
                <LuChevronsLeft />
            </button>
            <button
                className="border border-gray-400 hover:cursor-pointer hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => { router.push(`/employees/${employees[prev].id}`); updateCurrent(prev); }}
            >
                <LuChevronLeft />
            </button>
            <div className="text-xs text-gray-800 p-1">
                {current}
            </div>
            <button
                className="border border-gray-400 hover:cursor-pointer hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => { router.push(`/employees/${employees[next].id}`); updateCurrent(next); }}
            >
                <LuChevronRight />
            </button>
            <button
                className="border border-gray-400 hover:cursor-pointer hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => { router.push(`/employees/${employees[last].id}`); updateCurrent(last); }}
            >
                <LuChevronsRight />
            </button>
        </div>
    )
}