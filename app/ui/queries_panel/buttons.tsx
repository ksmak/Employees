'use client'

import { deleteQueryItem, getEmployeesByQuery } from "@/app/lib/actions"
import { exportTable, fillEmployees, generateSQL, sortData } from "@/app/lib/config"
import { useEmployeesStore } from "@/app/lib/stores"
import { QueryStateType } from "@/app/lib/types"
import { useRouter } from "next/navigation"
import { useState } from "react"
import DeleteModal from "@/app/ui/delete_modal"
import Button from "@/app/ui/button"

interface ButtonsProps {
    setMessage: React.Dispatch<React.SetStateAction<string>>,
    state: QueryStateType,
    setState: React.Dispatch<React.SetStateAction<QueryStateType>>,
    setIsNewQuery: React.Dispatch<React.SetStateAction<boolean>>,
    setQueryModal: React.Dispatch<React.SetStateAction<boolean>>,
    setQueryListModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function Buttons({
    setMessage,
    state,
    setState,
    setIsNewQuery,
    setQueryModal,
    setQueryListModal,
}: ButtonsProps) {

    const router = useRouter()
    const [modal, setModal] = useState<boolean>(false)
    const query = useEmployeesStore((state) => state.query)
    const employees = useEmployeesStore((state) => state.employees)
    const updateEmployees = useEmployeesStore((state) => state.updateEmployees)
    const updateCurrent = useEmployeesStore((state) => state.updateCurrent)
    const updateLastLink = useEmployeesStore((state) => state.updateLastLink)
    const isFill = useEmployeesStore((state) => state.isFill)
    const updateIsFill = useEmployeesStore((state) => state.updateIsFill)

    async function runSQL() {
        const sql = generateSQL(query.conditions)

        if (!query.conditions.length) {
            setMessage('Запрос пустой!')
            return
        }

        const result = await getEmployeesByQuery(sql)

        if (result.error) {
            setMessage(`${result.error}\n "${sql}"`)
            return
        }


        if (result.employees && result.employees.length > 0) {
            updateEmployees(result.employees)
            updateCurrent(0)
            updateLastLink('/queries')
            setQueryModal(true)
            updateIsFill(false)

        } else {
            setMessage(`Найдено 0 записей`)
        }


    }

    const removeQuery = async () => {
        if (!query.id) return

        const result = await deleteQueryItem(query.id)

        if (result?.error) {
            setMessage(`При удалении запроса возникла ошибка!\n${result?.error}`)
        }

        setModal(false)

        router.push("/queries")
    }

    const executeSort = async () => {
        let filledEmployees = employees
        if (!isFill) {
            filledEmployees = await fillEmployees(employees)
            updateEmployees(filledEmployees)
            updateIsFill(true)
        }
        let sortedEmployees = sortData(filledEmployees, query.sortFields)
        updateEmployees(sortedEmployees)
        setState("table")
    }

    const executExcel = async () => {
        let filledEmployees = employees
        if (!isFill) {
            filledEmployees = await fillEmployees(employees)
            updateEmployees(filledEmployees)
            updateIsFill(true)
        }
        await exportTable(filledEmployees, query)
    }

    return (
        <div >
            {modal && <DeleteModal
                caption="Вы действительно хотите удалить запрос?"
                setModal={setModal}
                removeItem={removeQuery}
            />}
            <div className="flex flex-row gap-3">
                {state === "search"
                    ? <>
                        <Button
                            primary
                            onClick={() => router.push('/queries')}
                        >
                            Новый запрос
                        </Button>
                        <Button
                            primary
                            onClick={() => runSQL()}
                        >
                            Выполнить запрос
                        </Button>
                        <Button
                            primary
                            onClick={() => { setIsNewQuery(false); setQueryListModal(true) }}
                        >
                            Открыть запрос
                        </Button>
                        <Button
                            primary
                            onClick={() => { setIsNewQuery(true); setQueryListModal(true) }}
                            hidden={!query.id}
                        >
                            Сохранить запрос
                        </Button>
                        <Button
                            danger
                            onClick={() => { setModal(true) }}
                            hidden={!query.id}
                        >
                            Удалить запрос
                        </Button>
                    </>
                    : state === "sort"
                        ? <>
                            <Button
                                primary
                                onClick={() => executeSort()}
                            >
                                Сортировать
                            </Button>
                            <Button
                                secondary
                                onClick={() => setState("search")}
                            >
                                Отмена
                            </Button>
                        </>
                        : state === "table"
                            ? <>
                                <Button
                                    primary
                                    onClick={() => executExcel()}
                                >
                                    Экспортировать в Excel
                                </Button>
                                <Button
                                    secondary
                                    onClick={() => setState("sort")}
                                >
                                    Отмена
                                </Button>
                            </>
                            : null}
            </div>
        </div>
    )
}