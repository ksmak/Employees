'use client'

import { useDictionaries } from "@/app/contexts/dictionaries"
import { FieldType, QueryStateType, QueryType } from "@/app/lib/types"
import { useState } from "react"
import ConditionModal from "./condition_modal"
import Buttons from "./buttons"
import MessageModal from "./message_modal"
import FieldsPanel from "./fields_panel"
import ConditionsPanel from "./conditions_panel"
import QueryModal from "./query_modal"
import QueryListModal from "./querylist_modal"

interface QueriesPanelProps {
    fields: FieldType[],
    queries: QueryType[],
}

export default function QueriesPanel({
    fields,
    queries,
}: QueriesPanelProps) {
    const { data, isLoading, error } = useDictionaries()
    const [state, setState] = useState<QueryStateType>("search")
    const [message, setMessage] = useState('')
    const [conditionModal, setConditionModal] = useState<boolean>(false)
    const [queryModal, setQueryModal] = useState<boolean>(false)
    const [queryListModal, setQueryListModal] = useState<boolean>(false)
    const [isNewQuery, setIsNewQuery] = useState<boolean>(false)

    if (isLoading) return <p>Загрузка справочников...</p>

    if (error) return <p>{error}</p>

    if (!data) return null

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
                dictionaries={data}
                setConditionModal={setConditionModal}
            />}
            {queryModal && <QueryModal
                setState={setState}
                setQueryModal={setQueryModal}
            />}
            {queryListModal && <QueryListModal
                queries={queries}
                isNew={isNewQuery}
                setMessage={setMessage}
                setQueryListModal={setQueryListModal}
            />}
            <Buttons
                setMessage={setMessage}
                state={state}
                setState={setState}
                setIsNewQuery={setIsNewQuery}
                setQueryModal={setQueryModal}
                setQueryListModal={setQueryListModal}
            />
            <div className="min-h-0 grid grid-cols-2 gap-5 p-2">
                <FieldsPanel
                    fields={fields}
                    state={state}
                    setConditionModal={setConditionModal}
                />
                <ConditionsPanel
                    state={state}
                    dictionaries={data}
                    setConditionModal={setConditionModal}
                />
            </div>
        </>
    )
}