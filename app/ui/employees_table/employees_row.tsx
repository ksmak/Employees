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
      className={clsx("grid text-xs even:bg-gray-100 hover:bg-gray-200")}
      style={{ gridTemplateColumns: colsWeight }}
      onClick={handlerOpen}
    >
      <div className="overflow-hidden whitespace-nowrap text-ellipsis border border-gray-300 px-1">{employee.surname}</div>
      <div className="overflow-hidden whitespace-nowrap text-ellipsis border border-gray-300 px-1">{employee.name}</div>
      <div className="overflow-hidden whitespace-nowrap text-ellipsis border border-gray-300 px-1">{employee.middlename}</div>
      <div className="overflow-hidden whitespace-nowrap text-ellipsis border border-gray-300 px-1">{employee.management_name}</div>
      <div className="overflow-hidden whitespace-nowrap text-ellipsis border border-gray-300 px-1">{employee.department_name}</div>
      <div className="overflow-hidden whitespace-nowrap text-ellipsis border border-gray-300 px-1">{employee.position_name}</div>
    </div>
  );
}