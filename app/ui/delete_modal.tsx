'use client'

import Button from "./button"

interface DeleteModalProps {
    caption: string
    setModal: React.Dispatch<React.SetStateAction<boolean>>,
    removeItem?: React.MouseEventHandler<HTMLButtonElement>,
}

export default function DeleteModal({
    caption,
    setModal,
    removeItem,
}: DeleteModalProps) {
    return (
        <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/50">
            <div className="bg-white shadow-xl p-6 rounded-lg w-full max-w-sm">
                <p className="mb-4 text-xs">{caption}</p>
                <div className='flex flex-row justify-center items-center gap-3'>
                    <Button
                        danger
                        onClick={removeItem}
                    >
                        Удалить
                    </Button>
                    <Button
                        secondary
                        onClick={() => setModal(false)}
                    >
                        Отмена
                    </Button>
                </div>
            </div>
        </div>
    )
}