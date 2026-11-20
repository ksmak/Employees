'use client'

interface DeleteModalProps {
    setModal: React.Dispatch<React.SetStateAction<boolean>>,
    handlerDelete: () => void,
}

export default function DeleteModal({
    setModal,
    handlerDelete,
}: DeleteModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
                <h3 className="text-sm font-bold mb-4">Удаление</h3>
                <p className="mb-4 text-xs">Вы действительно хотите удалить данное сотрудника?</p>
                <div className='flex flex-row gap-3 items-center justify-center'>
                    <button
                        onClick={handlerDelete}
                        className="px-2 py-1 bg-red-300 rounded-sm text-xs"
                    >
                        Удалить
                    </button>
                    <button
                        onClick={() => setModal(false)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                    >
                        Отмена
                    </button>
                </div>
            </div>
        </div>
    )
}