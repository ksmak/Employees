'use client'

import Button from "./button"

interface SaveModalProps {
    value: string,
    setValue: React.Dispatch<React.SetStateAction<string>>,
    setModal: React.Dispatch<React.SetStateAction<boolean>>,
    saveItem?: React.MouseEventHandler<HTMLButtonElement>,
}

export default function SaveModal({
    value,
    setValue,
    setModal,
    saveItem,
}: SaveModalProps) {

    return (
        <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/50">
            <div className="bg-white shadow-xl p-6 rounded-lg w-full max-w-sm">
                <input
                    className="p-1 border border-gray-300 rounded w-full text-xs"
                    type="text"
                    onChange={(e) => setValue(e.target.value)}
                    value={value}
                />
                <div className='flex flex-row justify-center items-center gap-3 mt-3'>
                    <Button
                        primary
                        onClick={saveItem}
                    >
                        Сохранить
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