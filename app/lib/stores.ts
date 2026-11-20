import { create } from "zustand"
import { ConditionType, EmployeeType, FieldType } from "./types"

interface EmployeesStoreType {
    employees: EmployeeType[],
    current: number,
    lastLink: string,
    conditions: ConditionType[],
    condition: { data: ConditionType, index: number }
    sortFields: FieldType[],
    tableFields: FieldType[],
    updateEmployees: (newEmployees: EmployeeType[]) => void,
    updateCurrent: (newCurrent: number) => void,
    updateLastLink: (newLink: string) => void,
    updateConditions: (newConditions: ConditionType[]) => void,
    updateCondition: (condition: { data: ConditionType, index: number }) => void,
    updateSortFields: (newFields: FieldType[]) => void,
    updateTableFields: (newFields: FieldType[]) => void,
}

export const useEmployeesStore = create<EmployeesStoreType>((set) => ({
    employees: [],
    current: 0,
    lastLink: '/employees',
    conditions: [],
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
    sortFields: [],
    tableFields: [],
    updateEmployees: (newEmployees: EmployeeType[]) => set({ employees: newEmployees }),
    updateCurrent: (newCurrent: number) => set({ current: newCurrent }),
    updateLastLink: (newLink: string) => set({ lastLink: newLink }),
    updateConditions: (newConditions: ConditionType[]) => set({ conditions: newConditions }),
    updateCondition: (newCondition: { data: ConditionType, index: number }) => set({ condition: newCondition }),
    updateSortFields: (newFields: FieldType[]) => set({ sortFields: newFields }),
    updateTableFields: (newFields: FieldType[]) => set({ tableFields: newFields }),
}))