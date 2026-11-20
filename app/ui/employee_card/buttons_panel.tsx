'use client'

import { useEmployeesStore } from '@/app/lib/stores'
import { useRouter } from 'next/navigation'

interface ButtonsPanelProps {
    edit: boolean,
    isNew: boolean,
    setEdit: React.Dispatch<React.SetStateAction<boolean>>,
    handlerCancel: () => void,
    setModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function ButtonsPanel({
    edit,
    isNew,
    setEdit,
    handlerCancel,
    setModal,
}: ButtonsPanelProps) {
    const router = useRouter()
    const lastLink = useEmployeesStore((state) => state.lastLink)

    return (
        <div className="flex flex-row items-center justify-end gap-3 p-2">
            <button
                className="border border-red-300 bg-red-200 hover:bg-red-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => setModal(true)}
                hidden={edit || isNew}
            >
                Удалить
            </button>
            <button
                className="border border-gray-300 bg-gray-200 hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => setEdit(true)}
                hidden={edit}
            >
                Редактировать
            </button>
            <button
                className="border border-gray-300 bg-gray-200 hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                form="formEmployee"
                type="submit"
                hidden={!edit}
            >
                Сохранить
            </button>
            <button
                className="border border-gray-300 bg-gray-200 hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={() => router.push(lastLink)}
                hidden={edit}
            >
                Закрыть
            </button>
            <button
                className="border border-gray-300 bg-gray-200 hover:bg-gray-300 rounded-sm px-2 py-1 text-xs"
                onClick={handlerCancel}
                hidden={!edit}
            >
                Отмена
            </button>
        </div>
    )
}