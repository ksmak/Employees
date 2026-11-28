'use client'

import { Dictionaries, QueryStateType } from "@/app/lib/types"
import { useCallback, useEffect, useState } from "react"
import ConditionModal from "./condition_modal"
import Buttons from "./buttons"
import MessageModal from "./message_modal"
import FieldsPanel from "./fields_panel"
import ConditionsPanel from "./conditions_panel"
import QueryModal from "./query_modal"
import QueryListModal from "./querylist_modal"
import { fields } from "@/app/lib/config"
import { useSearchParams } from "next/navigation"
import { getQueryItem } from "@/app/lib/actions"
import { useEmployeesStore } from "@/app/lib/stores"
import { useDictionaries } from "@/app/providers/dictionary_provider"


export default function QueriesMain() {
    const searchParams = useSearchParams()
    const queryId = searchParams.get('id')
    const [state, setState] = useState<QueryStateType>("search")
    const [message, setMessage] = useState('')
    const [conditionModal, setConditionModal] = useState<boolean>(false)
    const [queryModal, setQueryModal] = useState<boolean>(false)
    const [queryListModal, setQueryListModal] = useState<boolean>(false)
    const [isNewQuery, setIsNewQuery] = useState<boolean>(false)
    const query = useEmployeesStore((state) => state.query)
    const updateQuery = useEmployeesStore((state) => state.updateQuery)
    const { data, error, isLoading } = useDictionaries()
    const emptyDict: Dictionaries = {
        genders: [],
        managements: [],
        departments: [],
        positions: [],
    }

    const openQuery = useCallback(async (id: string) => {
        const result = await getQueryItem(Number(id))

        if (result?.error) {
            setMessage(`При открытии запроса возникла ошибка!\n${result.error}`)
            return
        }

        if (result?.data) {
            updateQuery(result.data)
        }
    }, [updateQuery])

    useEffect(() => {
        if (queryId) {
            openQuery(queryId)
        } else {
            updateQuery({
                name: '',
                conditions: [],
                sortFields: [],
                tableFields: [],
            })
        }
    }, [queryId, openQuery])

    if (isLoading) return <p>Загрузка справочников...</p>

    if (error) throw new Error(error)

    return (
        <>
            {message && (
                <MessageModal
                    message={message}
                    setMessage={setMessage}
                />
            )}
            {conditionModal && <ConditionModal
                fields={fields}
                dictionaries={data || emptyDict}
                setConditionModal={setConditionModal}
            />}
            {queryModal && <QueryModal
                setState={setState}
                setQueryModal={setQueryModal}
            />}
            {queryListModal && <QueryListModal
                isNew={isNewQuery}
                setMessage={setMessage}
                setQueryListModal={setQueryListModal}
            />}
            <div className="flex flex-row justify-between items-center bg-white p-2 border border-gray-300">
                <Buttons
                    setMessage={setMessage}
                    state={state}
                    setIsNewQuery={setIsNewQuery}
                    setQueryModal={setQueryModal}
                    setQueryListModal={setQueryListModal}
                />
                <div className="text-gray-800 text-xs text-center grow">{query.name}</div>
            </div>

            <div className="gap-5 grid grid-cols-2 p-2 min-h-0">
                <FieldsPanel
                    fields={fields}
                    state={state}
                    setConditionModal={setConditionModal}
                />
                <ConditionsPanel
                    state={state}
                    dictionaries={data || emptyDict}
                    setConditionModal={setConditionModal}
                />
            </div>
        </>
    )
}