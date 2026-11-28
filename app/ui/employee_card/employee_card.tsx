'use client'

import { EmployeeType, FormState } from '@/app/lib/types'
import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { deleteEmployee, updateEmployee } from '@/app/lib/actions'
import EmployeeForm from './employee_form'
import TopPanel from './top_panel'
import DeleteModal from '@/app/ui/delete_modal'
import { useEmployeesStore } from '@/app/lib/stores'
import { useDictionaries } from '@/app/providers/dictionary_provider'

interface EmployeeCardProps {
    employee?: EmployeeType
}

export default function EmployeeCard({
    employee
}: EmployeeCardProps) {
    const lastLink = useEmployeesStore((state) => state.lastLink)
    const [edit, setEdit] = useState(!employee)
    const [modal, setModal] = useState(false)
    const initialState: FormState = { success: false }
    const [state, action, pending] = useActionState(updateEmployee, initialState)
    const router = useRouter()
    const { data, error, isLoading } = useDictionaries()
    const isNew = !employee

    useEffect(() => {
        if (state?.success) {
            setEdit(false)
        }
    }, [state])

    const handleCancel = () => {
        if (isNew) {
            router.push("/employees")
            return
        }

        setEdit(false)
    }

    const handleDelete = async () => {
        if (employee?.id) {
            await deleteEmployee(employee.id)
            router.push(lastLink)
        }
    }

    if (isLoading) return <p>Загрузка справочников...</p>

    if (error) throw new Error(error)

    return (
        <>
            {modal && (
                <DeleteModal
                    caption="Вы действительно хотите удалить сотрудника?"
                    setModal={setModal}
                    removeItem={handleDelete}
                />
            )}
            <TopPanel
                state={state}
                edit={edit}
                isNew={isNew}
                setEdit={setEdit}
                handlerCancel={handleCancel}
                setModal={setModal}
            />
            <EmployeeForm
                employee={employee}
                action={action}
                state={state}
                edit={edit}
                pending={pending}
                dictionaries={data}
            />
        </>
    )
}