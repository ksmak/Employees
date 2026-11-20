interface MessageModalProps {
    message: string,
    setMessage: React.Dispatch<React.SetStateAction<string>>,
}

export default function MessageModal({
    message,
    setMessage,
}: MessageModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
                <h3 className="text-sm font-bold mb-4">Сообщение</h3>
                <p className="mb-4 text-xs">{message}</p>
                <div className='flex flex-row gap-3 items-center justify-center'>
                    <button
                        onClick={() => setMessage('')}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                    >
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    )
}