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

    const query = useEmployeesStore((state) => state.query)
    const updateQuery = useEmployeesStore((state) => state.updateQuery)
    const updateCondition = useEmployeesStore((state) => state.updateCondition)

    const showCondition = (condition: ConditionType, index: number) => {
        updateCondition({ data: condition, index: index })
        setConditionModal(true)
    }

    const removeSortField = (index: number) => {
        let newSortFields = query.sortFields.filter((_, fieldIndex) => fieldIndex !== index)
        updateQuery({ ...query, sortFields: newSortFields })
    }

    const removeTableField = (index: number) => {
        let newTableFields = query.tableFields.filter((_, fieldIndex) => fieldIndex !== index)
        updateQuery({ ...query, tableFields: newTableFields })
    }

    return (
        <div className="bg-white p-1 rounded-sm overflow-y-auto text-blue-600 text-xs">
            {state === "search" ? query.conditions.map((cond, index) => (
                <div
                    className="hover:bg-gray-300 text-gray-800 hover:cursor-pointer"
                    key={index}
                    onClick={() => showCondition(cond, index)}
                >
                    {displayCondition(cond, dictionaries)}
                </div>
            ))
                : state === "sort" ? query.sortFields.map((field, index) => (
                    <div
                        className="hover:bg-blue-300 text-blue-800 hover:cursor-pointer"
                        key={index}
                        onClick={() => removeSortField(index)}
                    >
                        {field.title}
                    </div>))
                    : state === "table" ? query.tableFields.map((field, index) => (
                        <div
                            className="hover:bg-blue-300 text-blue-800 hover:cursor-pointer"
                            key={index}
                            onClick={() => removeTableField(index)}
                        >
                            {field.title}
                        </div>))
                        : null
            }
        </div >
    )
}