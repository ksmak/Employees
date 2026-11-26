'use client'

import Link from "next/link"
import Button from "@/app/ui/button"

export default function EmployeesPanel() {
    return (
        <div className="flex flex-row justify-end items-center px-2 py-1">
            <Button
                as="a"
                href="/employees/create"
                primary
            >
                Добавить нового сотрудника
            </Button>
        </div>
    )
}