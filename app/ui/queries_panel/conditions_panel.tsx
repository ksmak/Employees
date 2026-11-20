import { displayCondition } from "@/app/lib/config"
import { useEmployeesStore } from "@/app/lib/stores"
import { ConditionType, Dictionaries, QueryStateType } from "@/app/lib/types"

interface ConditionsPanelProps {
    state: QueryStateType,
    dictionaries: Dictionaries,
    setConditionModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function ConditionsPanel({
    state,
    dictionaries,
    setConditionModal,
}: ConditionsPanelProps) {

    const conditions = useEmployeesStore((state) => state.conditions)
    const updateCondition = useEmployeesStore((state) => state.updateCondition)
    const sortFields = useEmployeesStore((state) => state.sortFields)
    const updateSortFields = useEmployeesStore((state) => state.updateSortFields)
    const tableFields = useEmployeesStore((state) => state.tableFields)
    const updateTableFields = useEmployeesStore((state) => state.updateTableFields)

    function showCondition(condition: ConditionType, index: number) {
        updateCondition({ data: condition, index: index })
        setConditionModal(true)
    }

    return (
        <div className="bg-white text-xs text-blue-600 p-1 rounded-sm overflow-y-auto">
            {state === "search" ? conditions.map((cond, index) => (
                <div
                    className="hover: bg-gray-300 hover:text-white text-gray-400"
                    key={index}
                    onClick={() => showCondition(cond, index)}
                >
                    {displayCondition(cond, dictionaries)}
                </div>
            ))
                : state === "sort" ? sortFields.map((field, index) => (
                    <div
                        className="hover:cursor-pointer hover:bg-blue-300 hover:text-white text-blue-400"
                        key={index}
                        onClick={() => updateSortFields(sortFields.filter((_, fieldIndex) => fieldIndex !== index))}
                    >
                        {field.title}
                    </div>))
                    : state === "table" ? tableFields.map((field, index) => (
                        <div
                            className="hover:cursor-pointer hover:bg-blue-300 hover:text-white text-blue-400"
                            key={index}
                            onClick={() => updateTableFields(tableFields.filter((_, fieldIndex) => fieldIndex !== index))}
                        >
                            {field.title}
                        </div>))
                        : null
            }
        </div >
    )
}