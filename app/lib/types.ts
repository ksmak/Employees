export type DictionaryType = {
  id: number;
  name: string;
};

export type Dictionaries = {
  genders: DictionaryType[],
  departments: DictionaryType[]
  managements: DictionaryType[]
  positions: DictionaryType[]
}

export type EmployeeType = {
  id: number;
  surname: string;
  name: string;
  middlename: string;
  birthdate: string;
  gender_id: number;
  email: string;
  phone: string;
  address: string;
  department_id: number;
  management_id: number;
  position_id: number;
  salary: number;
  gender_name: string;
  department_name: string;
  management_name: string;
  position_name: string;
  created_at: string;
  updated_at: string;
};

export type HistoryType = {
  id: number;
  order: string;
  order_date: string;
  employee_id: number;
  department_id: number;
  management_id: number;
  position_id: number;
  salary: number;
  action: string;
  created_at: string;
  changed_at: string;
};

export type ColumnType = {
  title: string,
  weight: string,
  field: string,
}

export type FieldType = {
  title: string,
  name: string,
  fieldType: "text" | "number" | "date" | "dict" | "datetime",
  dictionary?: string,
}

export type OperandType =
  | "equal"
  | "not equal"
  | "more"
  | "more equal"
  | "less"
  | "less equal"
  | "between"
  | "start"
  | "end"
  | "match";

export type LogicType =
  | ""
  | "and"
  | "or";

export type ConditionType = {
  left_br: boolean,
  fieldIndex: number,
  operand: OperandType,
  value_1: string,
  value_2: string,
  right_br: boolean,
  logic: LogicType,
}

export type QueryStateType =
  | "search"
  | "sort"
  | "table";

export type QueryType = {
  id?: number,
  name: string,
  conditions: ConditionType[],
  sortFields: FieldType[],
  tableFields: FieldType[],
  created_at?: string;
  updated_at?: string;
}