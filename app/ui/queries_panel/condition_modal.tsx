'use client'

import { dictOperands, getDictionary, numberOperands, textOperands } from "@/app/lib/config";
import { useEmployeesStore } from "@/app/lib/stores";
import { ConditionType, Dictionaries, DictionaryType, FieldType, OperandType } from "@/app/lib/types"
import { useState } from "react";

interface ConditionModalProps {
    fields: FieldType[],
    dictionaries: Dictionaries,
    setConditionModal: React.Dispatch<React.SetStateAction<boolean>>,
}
export default function ConditionModal({
    fields,
    dictionaries,
    setConditionModal,
}: ConditionModalProps) {

    const condition = useEmployeesStore((state) => state.condition)
    const conditions = useEmployeesStore((state) => state.conditions)
    const updateConditions = useEmployeesStore((state) => state.updateConditions)
    const [cond, setCond] = useState<ConditionType>(condition.data)

    function handlerSave() {
        if (condition.index < 0) {
            updateConditions([...conditions, cond])
        } else {
            let newConditions = conditions;
            newConditions.splice(condition.index, 1, cond)
            updateConditions(newConditions)
        }
        setConditionModal(false)
    }

    function handlerDelete() {
        if (condition.index < 0) {
            updateConditions([...conditions, cond])
        } else {
            const newConditions = [...conditions]
            newConditions.splice(condition.index, 1)
            updateConditions(newConditions)
        }
        setConditionModal(false)
    }

    const selectedField = fields[cond.fieldIndex];
    const selectedDictionary = selectedField?.dictionary;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-xl w-full">
                <h3 className="text-sm font-bold mb-4">Добавление/Изменение условия</h3>
                <div>
                    <div className="flex flex-row gap-2 items-center justify-center text-xs mb-2">
                        <div className="flex flex-row items-center">
                            <input
                                id="logicNone"
                                type="radio"
                                name="logic"
                                checked={cond.logic == ""}
                                onChange={(e) => setCond({
                                    ...cond,
                                    logic: ""
                                })}
                            />
                            <label className="px-2" htmlFor="logicNone">Нет</label>
                        </div>
                        <div className="flex flex-row items-center">
                            <input
                                id="logicAnd"
                                type="radio"
                                name="logic"
                                checked={cond.logic == "and"}
                                onChange={(e) => setCond({
                                    ...cond,
                                    logic: "and"
                                })}
                            />
                            <label className="px-2" htmlFor="logicAnd">И</label>
                        </div>
                        <div className="flex flex-row items-center">
                            <input
                                id="logicOr"
                                type="radio"
                                name="logic"
                                checked={cond.logic == "or"}
                                onChange={(e) => setCond({
                                    ...cond,
                                    logic: "or"
                                })}
                            />
                            <label className="px-2" htmlFor="logicOr">ИЛИ</label>
                        </div>
                    </div>
                    <div className="flex flex-row gap-2 items-center text-xs">
                        <div className="flex flex-row items-center">
                            <label className="px-2" htmlFor="leftBr">{`(`}</label>
                            <input
                                id="leftBr"
                                type="checkbox"
                                checked={cond.left_br}
                                onChange={(e) => setCond({
                                    ...cond,
                                    left_br: e.target.checked
                                })}
                            />
                        </div>
                        <select
                            className="border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none"
                            value={cond.fieldIndex}
                            onChange={(e) => setCond({
                                ...cond,
                                fieldIndex: Number(e.target.value)
                            })}
                        >
                            {fields.map((field, index) => (
                                <option key={index} value={index}>{field.title}</option>
                            ))}
                        </select>
                        <select
                            className="border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-36 focus:outline-none"
                            value={cond.operand}
                            onChange={(e) => setCond({
                                ...cond,
                                operand: e.target.value as OperandType,
                            })}
                        >
                            {fields[cond.fieldIndex].fieldType === "text"
                                ? textOperands.map((oper, index) => (
                                    <option key={index} value={oper.value}>
                                        {oper.title}
                                    </option>))
                                : fields[cond.fieldIndex].fieldType === "date" || fields[cond.fieldIndex].fieldType === "number" || fields[cond.fieldIndex].fieldType == "datetime"
                                    ? numberOperands.map((oper, index) => (
                                        <option key={index} value={oper.value}>
                                            {oper.title}
                                        </option>))
                                    : fields[cond.fieldIndex].fieldType === "dict"
                                        ? dictOperands.map((oper, index) => (
                                            <option key={index} value={oper.value}>
                                                {oper.title}
                                            </option>))
                                        : null
                            }
                        </select>
                    </div>
                    {fields[cond.fieldIndex].fieldType == "text"
                        ? <div>
                            <input
                                className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                type="text"
                                value={cond.value_1}
                                onChange={(e) => setCond({
                                    ...cond,
                                    value_1: e.target.value
                                })}
                                placeholder="Значение 1"
                            />
                            <input
                                className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                type="text"
                                value={cond.value_2}
                                onChange={(e) => setCond({
                                    ...cond,
                                    value_2: e.target.value
                                })}
                                placeholder="Значение 2"
                            />
                        </div>
                        : fields[cond.fieldIndex].fieldType == "number"
                            ? <div>
                                <input
                                    className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                    type="number"
                                    value={cond.value_1}
                                    onChange={(e) => setCond({
                                        ...cond,
                                        value_1: e.target.value
                                    })}
                                    placeholder="Значение 1"
                                />
                                <input
                                    className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                    type="number"
                                    value={cond.value_2}
                                    onChange={(e) => setCond({
                                        ...cond,
                                        value_2: e.target.value
                                    })}
                                    placeholder="Значение 2"
                                />
                            </div>
                            : fields[cond.fieldIndex].fieldType == "date" ?
                                <div>
                                    <input
                                        className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                        type="date"
                                        value={cond.value_1}
                                        onChange={(e) => setCond({
                                            ...cond,
                                            value_1: e.target.value
                                        })}
                                        placeholder="Значение 1"
                                    />
                                    <input
                                        className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                        type="date"
                                        value={cond.value_2}
                                        onChange={(e) => setCond({
                                            ...cond,
                                            value_2: e.target.value
                                        })}
                                        placeholder="Значение 2"
                                    />
                                </div>
                                : fields[cond.fieldIndex].fieldType == "datetime" ?
                                    <div>
                                        <input
                                            className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                            type="datetime-local"
                                            value={cond.value_1}
                                            onChange={(e) => setCond({
                                                ...cond,
                                                value_1: e.target.value
                                            })}
                                            placeholder="Значение 1"
                                        />
                                        <input
                                            className="mt-2 border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none text-xs"
                                            type="datetime-local"
                                            value={cond.value_2}
                                            onChange={(e) => setCond({
                                                ...cond,
                                                value_2: e.target.value
                                            })}
                                            placeholder="Значение 2"
                                        />
                                    </div>
                                    : fields[cond.fieldIndex].fieldType == "dict" ?
                                        <div>
                                            <select
                                                className="my-2 text-xs border border-gray-300 px-2 py-1 rounded overflow-hidden whitespace-nowrap text-ellipsis w-full focus:outline-none"
                                                value={cond.value_1}
                                                onChange={(e) => setCond({
                                                    ...cond,
                                                    value_1: e.target.value
                                                })}
                                            >
                                                <option value="">-</option>
                                                {
                                                    selectedDictionary && getDictionary(selectedDictionary, dictionaries).map((dictionary) => (
                                                        <option key={dictionary.id} value={dictionary.id}>{dictionary.name}</option>
                                                    ))}
                                            </select>
                                        </div>
                                        : null}
                    <div>
                        <div className="ml-2 flex flex-row items-center">
                            <input
                                id="rightBr"
                                type="checkbox"
                                checked={cond.right_br}
                                onChange={(e) => setCond({
                                    ...cond,
                                    right_br: e.target.checked
                                })}
                            />
                            <label className="px-2" htmlFor="rightBr">{`)`}</label>
                        </div>
                    </div>
                </div>
                <div className='flex flex-row gap-3 items-center justify-center'>
                    <button
                        onClick={handlerSave}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                    >
                        Сохранить
                    </button>
                    <button
                        onClick={handlerDelete}
                        className="px-2 py-1 bg-red-300 rounded-sm text-xs"
                    >
                        Удалить
                    </button>
                    <button
                        onClick={() => setConditionModal(false)}
                        className="px-2 py-1 bg-gray-300 rounded-sm text-xs"
                    >
                        Отмена
                    </button>
                </div>
            </div>
        </div>
    )
}