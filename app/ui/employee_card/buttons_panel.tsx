'use client'

import { useEmployeesStore } from '@/app/lib/stores'
import { useRouter } from 'next/navigation'
import Button from '@/app/ui/button'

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
        <div className="flex flex-row justify-end items-center gap-3 p-2">
            <Button
                danger
                onClick={() => setModal(true)}
                hidden={edit || isNew}
            >
                Удалить
            </Button>
            <Button
                primary
                onClick={() => setEdit(true)}
                hidden={edit}
            >
                Редактировать
            </Button>
            <Button
                primary
                form="formEmployee"
                type="submit"
                hidden={!edit}
            >
                Сохранить
            </Button>
            <Button
                secondary
                onClick={() => router.push(lastLink)}
                hidden={edit}
            >
                Закрыть
            </Button>
            <Button
                secondary
                onClick={handlerCancel}
                hidden={!edit}
            >
                Отмена
            </Button>
        </div>
    )
}