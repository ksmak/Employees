'use client'

import { deleteDictionary, updateDictionary } from "@/app/lib/actions"
import { DictionaryType } from "@/app/lib/types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState, useTransition } from "react"
import DeleteModal from "@/app/ui/delete_modal"
import SaveModal from "@/app/ui/save_modal"
import Button from "@/app/ui/button"
import { BiTrash } from "react-icons/bi";
import { TbEditFilled } from "react-icons/tb";

interface DictionaryMainProps {
    dict: string
    data: DictionaryType[]
}

export default function DictionaryMain({
    dict,
    data,
}: DictionaryMainProps) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()
    const [editModal, setEditModal] = useState(false)
    const [delModal, setDelModal] = useState(false)
    const [message, setMessage] = useState("")
    const [dictId, setDictId] = useState<number | null>(null)
    const [value, setValue] = useState<string>("")



    function setDictionary(dict: string) {
        const params = new URLSearchParams(searchParams.toString())
        params.set('dict', dict)
        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`)
        })
    }

    async function deleteDict() {
        if (!dictId) {
            setDelModal(false)
            return
        }

        const result = await deleteDictionary(dict, dictId)

        if (result && "error" in result) {
            setMessage(result.error)
            setDelModal(false)
            return
        }

        setMessage("")
        setDelModal(false)
    }

    async function editDict() {
        const result = await updateDictionary(dict, dictId, value)

        if (result && "error" in result) {
            setMessage(result.error)
            setEditModal(false)
            return
        }

        setMessage("")
        setEditModal(false)
    }

    return (
        <div>
            {delModal && <DeleteModal
                caption="Вы действительно хотите удалить данную запись?"
                removeItem={deleteDict}
                setModal={setDelModal}
            />}
            {editModal && <SaveModal
                value={value}
                setValue={setValue}
                saveItem={editDict}
                setModal={setEditModal}
            />}
            <div className="flex flex-row justify-between items-center p-3">
                <div className="flex flex-row gap-3 text-xs">
                    <label
                        className="p-1"
                        htmlFor="selectDict"
                    >
                        Выберите справочник
                    </label>
                    <select
                        className="p-1 border border-gray-300 rounded w-96"
                        name="selectDict"
                        id="selectDict"
                        onChange={(e) => setDictionary(e.target.value)}
                        defaultValue={dict}
                    >
                        <option value="">-</option>
                        <option value="managements">Управления</option>
                        <option value="departments">Подразделения</option>
                        <option value="positions">Должности</option>
                        <option value="genders">Пол</option>
                    </select>
                </div>
                {dict && <Button
                    primary
                    onClick={() => { setDictId(null); setEditModal(true); setValue(""); }}
                >
                    Добавить
                </Button>}
            </div>
            <div className="flex flex-col bg-white [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-transparent px-1 [&::-webkit-scrollbar]:w-2 min-h-0 overflow-y-scroll">
                {data.map(d => (
                    <div key={d.id} className="flex flex-row items-center gap-2 hover:bg-gray-200 even:bg-gray-100 text-xs">
                        <div className="w-10 overflow-hidden text-ellipsis whitespace-nowrap">{d.id}</div>
                        <div className="overflow-hidden text-ellipsis whitespace-nowrap grow">{d.name}</div>
                        <Button
                            primary
                            onClick={() => { setEditModal(true); setDictId(d.id); setValue(d.name); }}
                        >

                            <TbEditFilled />
                        </Button>
                        <Button
                            danger
                            onClick={() => { setDelModal(true); setDictId(d.id); }}
                        >
                            <BiTrash />
                        </Button>
                    </div>
                ))}
            </div>
            <div className="p-2 font-medium text-red-600 text-xs">{message}</div>
        </div>
    )
}