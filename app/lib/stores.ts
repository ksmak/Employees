import { create } from "zustand"
import { ConditionType, Dictionaries, EmployeeType, QueryType } from "./types"

interface EmployeesStoreType {
    isFill: boolean,
    employees: EmployeeType[],
    current: number,
    lastLink: string,
    condition: { data: ConditionType, index: number },
    query: QueryType,
    updateIsFill: (newFill: boolean) => void,
    updateEmployees: (newEmployees: EmployeeType[]) => void,
    updateCurrent: (newCurrent: number) => void,
    updateLastLink: (newLink: string) => void,
    updateCondition: (condition: { data: ConditionType, index: number }) => void,
    updateQuery: (newQuery: QueryType) => void
}

export const useEmployeesStore = create<EmployeesStoreType>((set) => ({
    isFill: false,
    employees: [],
    current: 0,
    lastLink: '/employees',
    condition: {
        data: {
            left_br: false,
            fieldIndex: 0,
            operand: "equal",
            value_1: "",
            value_2: "",
            right_br: false,
            logic: "",
        },
        index: -1,
    },
    query: {
        name: '',
        conditions: [],
        sortFields: [],
        tableFields: [],
    },
    updateIsFill: (newFill: boolean) => set({ isFill: newFill }),
    updateEmployees: (newEmployees: EmployeeType[]) => set({ employees: newEmployees }),
    updateCurrent: (newCurrent: number) => set({ current: newCurrent }),
    updateLastLink: (newLink: string) => set({ lastLink: newLink }),
    updateCondition: (newCondition: { data: ConditionType, index: number }) => set({ condition: newCondition }),
    updateQuery: (newQuery: QueryType) => set({ query: newQuery })
}))