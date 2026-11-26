'use client'

import { useEmployeesStore } from "@/app/lib/stores";
import { useRouter } from "next/navigation";
import { LuChevronLeft } from "react-icons/lu";
import { LuChevronRight } from "react-icons/lu";
import { LuChevronsLeft } from "react-icons/lu";
import { LuChevronsRight } from "react-icons/lu";
import Button from "@/app/ui/button";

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
        <div className="flex flex-row items-center gap-2">
            <Button
                secondary
                onClick={() => { router.push(`/employees/${employees[first].id}`); updateCurrent(first); }}
            >
                <LuChevronsLeft />
            </Button>
            <Button
                secondary
                onClick={() => { router.push(`/employees/${employees[prev].id}`); updateCurrent(prev); }}
            >
                <LuChevronLeft />
            </Button>
            <div className="text-gray-800 text-xs">
                {current + 1}
            </div>
            <Button
                secondary
                onClick={() => { router.push(`/employees/${employees[next].id}`); updateCurrent(next); }}
            >
                <LuChevronRight />
            </Button>
            <Button
                secondary
                onClick={() => { router.push(`/employees/${employees[last].id}`); updateCurrent(last); }}
            >
                <LuChevronsRight />
            </Button>
        </div>
    )
}