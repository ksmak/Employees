'use client'

import { ColumnType, EmployeeType } from "@/app/lib/types"
import EmployeesTitle from "./employees_title"
import EmployeesFilter from "./employees_filter"
import EmployeesRows from "./employees_rows"
import EmployeesPagination from "./employees_pagination"
import EmployeesPanel from "./employees_panel"
import { useEffect } from "react"
import { useDictionaries } from "@/app/providers/dictionary_provider"


interface EmployeesTableProps {
    columns: ColumnType[],
    employees: EmployeeType[],
    currentPage: number,
    totalPages: number,
    totals: number,
}


export default function EmployeesMain({
    columns,
    employees,
    currentPage,
    totalPages,
    totals,
}: EmployeesTableProps) {
    const { data, error, isLoading } = useDictionaries()

    if (isLoading) return <p>Загрузка справочников...</p>

    if (error) return <div>{error}</div>

    return (
        <div className="flex flex-col min-h-0">
            <EmployeesPanel />
            <EmployeesTitle columns={columns} />
            <EmployeesFilter
                columns={columns}
                departments={data?.departments || []}
                managements={data?.managements || []}
                positions={data?.positions || []}
            />
            <EmployeesRows
                columns={columns}
                employees={employees}
            />
            <EmployeesPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totals={totals}
            />
        </div>
    )
}