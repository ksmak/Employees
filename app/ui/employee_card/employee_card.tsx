'use client'

import { EmployeeType } from '@/app/lib/types'
import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { deleteEmployee, FormState, updateEmployee } from '@/app/lib/actions'
import { useDictionaries } from '@/app/contexts/dictionaries'
import DeleteModal from './delete_modal'
import EmployeeForm from './employee_form'
import TopPanel from './top_panel'

interface EmployeeCardProps {
    employee?: EmployeeType
}

export default function EmployeeCard({
    employee
}: EmployeeCardProps) {
    const { data, isLoading, error } = useDictionaries()
    const [edit, setEdit] = useState(!employee)
    const [modal, setModal] = useState(false)
    const initialState: FormState = { success: false }
    const [state, action, pending] = useActionState(updateEmployee, initialState)
    const router = useRouter()
    const isNew = !employee

    useEffect(() => {
        if (state?.success) {
            setEdit(false)
        }
    }, [state])

    const handlerCancel = () => {
        if (isNew) {
            router.push("/employees")
            return
        }

        setEdit(false)
    }

    const handlerDelete = async () => {
        if (employee?.id) {
            await deleteEmployee(employee.id)
            router.push("/employees")
        }
    }

    if (isLoading) return <p>Загрузка справочников...</p>

    if (error) return <p>{error}</p>

    if (!data) return null

    return (
        <>
            {modal && (
                <DeleteModal
                    setModal={setModal}
                    handlerDelete={handlerDelete}
                />
            )}
            <TopPanel
                state={state}
                edit={edit}
                isNew={isNew}
                setEdit={setEdit}
                handlerCancel={handlerCancel}
                setModal={setModal}
            />
            <EmployeeForm
                employee={employee}
                action={action}
                state={state}
                edit={edit}
                pending={pending}
                data={data}
            />
        </>
    )
}