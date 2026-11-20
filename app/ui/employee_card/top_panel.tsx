'use client'

import { FormState } from "@/app/lib/actions"
import RecordPanel from "./record_panel"
import ButtonsPanel from "./buttons_panel"
import { useEmployeesStore } from "@/app/lib/stores"
import MessageLabel from "./message_label"

interface TopPanelProps {
    state: FormState,
    edit: boolean,
    isNew: boolean,
    setEdit: React.Dispatch<React.SetStateAction<boolean>>,
    handlerCancel: () => void,
    setModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function TopPanel({
    state,
    edit,
    isNew,
    setEdit,
    handlerCancel,
    setModal,
}: TopPanelProps) {
    const employees = useEmployeesStore(state => state.employees)

    return (
        <div className="flex flex-row justify-between items-center">
            <MessageLabel state={state} />
            {employees.length > 0 && <RecordPanel />}
            <ButtonsPanel
                edit={edit}
                isNew={isNew}
                setEdit={setEdit}
                handlerCancel={handlerCancel}
                setModal={setModal}
            />
        </div>
    )
}