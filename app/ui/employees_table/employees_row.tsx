'use client'

import { useEmployeesStore } from "@/app/lib/stores";
import { EmployeeType } from "@/app/lib/types"
import clsx from "clsx";
import { useRouter } from "next/navigation";

interface EmployeesRowProps {
  employee: EmployeeType,
  colsWeight: string,
}

export default function EmployeesRow({
  employee,
  colsWeight,
}: EmployeesRowProps) {
  const router = useRouter()
  const updateLastLink = useEmployeesStore((state) => state.updateLastLink)

  const handlerOpen = () => {
    updateLastLink('/employees')
    router.push(`/employees/${employee.id}`)
  }

  return (
    <div
      className={clsx("grid hover:bg-gray-200 even:bg-gray-100 text-xs hover:cursor-pointer")}
      style={{ gridTemplateColumns: colsWeight }}
      onClick={handlerOpen}
    >
      <div className="px-1 border border-gray-300 overflow-hidden text-ellipsis whitespace-nowrap">{employee.surname}</div>
      <div className="px-1 border border-gray-300 overflow-hidden text-ellipsis whitespace-nowrap">{employee.name}</div>
      <div className="px-1 border border-gray-300 overflow-hidden text-ellipsis whitespace-nowrap">{employee.middlename}</div>
      <div className="px-1 border border-gray-300 overflow-hidden text-ellipsis whitespace-nowrap">{employee.management_name}</div>
      <div className="px-1 border border-gray-300 overflow-hidden text-ellipsis whitespace-nowrap">{employee.department_name}</div>
      <div className="px-1 border border-gray-300 overflow-hidden text-ellipsis whitespace-nowrap">{employee.position_name}</div>
    </div>
  );
}