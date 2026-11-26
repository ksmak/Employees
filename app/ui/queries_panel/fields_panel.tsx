import { useEmployeesStore } from "@/app/lib/stores";
import { FieldType, QueryStateType } from "@/app/lib/types";
import clsx from "clsx";

interface FieldsPanelProps {
    fields: FieldType[],
    state: QueryStateType,
    setConditionModal: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function FieldsPanel({
    fields,
    state,
    setConditionModal,
}: FieldsPanelProps) {

    const updateCondition = useEmployeesStore((state) => state.updateCondition)
    const query = useEmployeesStore((state) => state.query)
    const updateQuery = useEmployeesStore((state) => state.updateQuery)


    const showCondition = (field: FieldType, index: number) => {
        updateCondition({
            data: {
                left_br: false,
                fieldIndex: index,
                operand: field.fieldType == "text" ? "start" : "equal",
                value_1: "",
                value_2: "",
                right_br: false,
                logic: "",
            },
            index: -1,
        })
        setConditionModal(true)
    }

    return (
        <div className="bg-white p-1 rounded-sm overflow-y-auto text-xs">
            {fields.map((field, index) => (
                <div
                    key={index}
                    className={clsx("hover:cursor-pointer",
                        {
                            "hover:bg-gray-300 text-gray-900": state === "search",
                            "hover:bg-blue-300 text-blue-900": state === "sort",
                            "hover:bg-green-300 text-green-900": state === "table",
                        },
                    )}
                    onClick={() =>
                        state === "search"
                            ? showCondition(field, index)
                            : state === "sort"
                                ? updateQuery({
                                    ...query, sortFields: [...query.sortFields, field]

                                })
                                : state === "table"
                                    ? updateQuery({
                                        ...query, tableFields: [...query.tableFields, field]

                                    })
                                    : null
                    }
                >
                    {field.title}
                </div>
            ))
            }
        </div >
    )
}