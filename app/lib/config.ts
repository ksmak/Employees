import { ColumnType, ConditionType, Dictionaries, EmployeeType, FieldType, QueryType } from "@/app/lib/types"
import ExcelJS from 'exceljs'
import { getEmployee } from "./actions"

export const saltRounds = 10

export const columns: ColumnType[] = [
    {
        title: 'Фамилия',
        weight: '16%',
        field: 'employees.surname',
    },
    {
        title: 'Имя',
        weight: '16%',
        field: 'employees.name',
    },
    {
        title: 'Отчество',
        weight: '16%',
        field: 'employees.middlename',
    },
    {
        title: 'Управление',
        weight: '18%',
        field: 'management_name',
    },
    {
        title: 'Подразделение',
        weight: '18%',
        field: 'department_name',
    },
    {
        title: 'Должность',
        weight: '16%',
        field: 'position_name',
    },
]

export const fields: FieldType[] = [
    {
        title: "Дата создания",
        name: "employees.created_at",
        fieldType: "datetime",
    },
    {
        title: "Дата изменения",
        name: "employees.changed_at",
        fieldType: "datetime",
    },
    {
        title: "Фамилия",
        name: "employees.surname",
        fieldType: "text",
    },
    {
        title: "Имя",
        name: "employees.name",
        fieldType: "text",
    },
    {
        title: "Отчество",
        name: "employees.middlename",
        fieldType: "text",
    },
    {
        title: "Дата рождения",
        name: "employees.birthdate",
        fieldType: "date",
    },
    {
        title: "Пол",
        name: "employees.gender_id",
        fieldType: "dict",
        dictionary: "genders"
    },
    {
        title: "Email",
        name: "employees.email",
        fieldType: "text",
    },
    {
        title: "Телефон",
        name: "employees.phone",
        fieldType: "text",
    },
    {
        title: "Адрес",
        name: "employees.address",
        fieldType: "text",
    },
    {
        title: "Управление",
        name: "employees.management_id",
        fieldType: "dict",
        dictionary: "managements",
    },
    {
        title: "Подразделение",
        name: "employees.department_id",
        fieldType: "dict",
        dictionary: "departments",
    },
    {
        title: "Должность",
        name: "employees.position_id",
        fieldType: "dict",
        dictionary: "positions",
    },
    {
        title: "Оклад",
        name: "employees.salary",
        fieldType: "number",
    },
    {
        title: "Передвижение: № приказа",
        name: "histories.order",
        fieldType: "text",
    },
    {
        title: "Передвижение: Дата приказа",
        name: "histories.order_date",
        fieldType: "date",
    },
    {
        title: "Передвижение: Управление",
        name: "histories.management_id",
        fieldType: "dict",
        dictionary: "managements",
    },
    {
        title: "Передвижение: Подразделение",
        name: "histories.department_id",
        fieldType: "dict",
        dictionary: "departments",
    },
    {
        title: "Передвижение: Должность",
        name: "histories.position_id",
        fieldType: "dict",
        dictionary: "positions",
    },
    {
        title: "Передвижение: Оклад",
        name: "histories.salary",
        fieldType: "number",
    },
    {
        title: "Передвижение: Описание",
        name: "histories.action",
        fieldType: "text",
    },
    {
        title: "Передвижение: Дата создания",
        name: "histories.created_at",
        fieldType: "date",
    },
    {
        title: "Передвижение: Дата изменения",
        name: "histories.changed_at",
        fieldType: "date",
    },
]

export function getDictionary(dict: string, dictionaries: Dictionaries) {
    switch (dict) {
        case "genders":
            return dictionaries?.genders || []
        case "managements":
            return dictionaries?.managements || []
        case "departments":
            return dictionaries?.departments || []
        case "positions":
            return dictionaries?.positions || []
        default:
            return []
    }
}

export function displayCondition(condition: ConditionType, dictionaries: Dictionaries): string {
    let content = ''
    switch (condition.logic) {
        case "and":
            content += ' --И-- '
            break
        case "or":
            content += ' --ИЛИ-- '
            break
    }
    content += condition.left_br ? ' --(-- ' : ''
    let value_1 = condition.value_1
    let field = fields[condition.fieldIndex]
    if (field.fieldType == "dict" && field.dictionary) {
        let val = getDictionary(field.dictionary, dictionaries).find(item => item.id == Number(value_1))?.name
        if (val) value_1 = val.toString()
    }
    switch (condition.operand) {
        case "equal":
            content += '<' + field.title + '> РАВНО "' + value_1 + '"'
            break
        case "not equal":
            content += '<' + field.title + '> НЕ РАВНО "' + value_1 + '"'
            break
        case "more":
            content += '<' + field.title + '> БОЛЬШЕ "' + condition.value_1 + '"'
            break
        case "more equal":
            content += '<' + field.title + '> БОЛЬШЕ РАВНО "' + condition.value_1 + '"'
            break
        case "less":
            content += '<' + field.title + '> МЕНЬШЕ "' + condition.value_1 + '"'
            break
        case "less equal":
            content += '<' + field.title + '> МЕНЬШЕ РАВНО "' + condition.value_1 + '"'
            break
        case "between":
            content += '<' + field.title + '> МЕЖДУ "' + condition.value_1 + '" и "' + condition.value_2 + '"'
            break
        case "start":
            content += '<' + field.title + '> НАЧИНАЕТСЯ С "' + condition.value_1 + '"'
            break
        case "end":
            content += '<' + field.title + '> ЗАКАНЧИВАЕТСЯ НА "' + condition.value_1 + '"'
            break
        case "match":
            content += '<' + field.title + '> СОДЕРЖИТ "' + condition.value_1 + '"'
            break
    }
    content += condition.right_br ? ' --)-- ' : ''

    return content
}

export const textOperands = [
    {
        title: 'начинается с',
        value: 'start',
    },
    {
        title: 'заканчивается на',
        value: 'end',
    },
    {
        title: 'содержит',
        value: 'match',
    },
    {
        title: 'равно',
        value: 'equal',
    },
]

export const numberOperands = [
    {
        title: 'равно',
        value: 'equal',
    },
    {
        title: 'не равно',
        value: 'not equal',
    },
    {
        title: 'больше',
        value: 'more',
    },
    {
        title: 'больше равно',
        value: 'more equal',
    },
    {
        title: 'меньше',
        value: 'less',
    },
    {
        title: 'меньше равно',
        value: 'less equal',
    },
    {
        title: 'между',
        value: 'between',
    },
]

export const dictOperands = [
    {
        title: 'равно',
        value: 'equal',
    },
    {
        title: 'не равно',
        value: 'not equal',
    },
]

export function generateSQL(conditions: ConditionType[]) {
    let select = 'SELECT DISTINCT employees.id '
    let from = ' FROM ', where = ' WHERE '
    let tables = ['employees']

    for (let condition of conditions) {
        switch (condition.logic) {
            case "and":
                where += ' AND '
                break
            case "or":
                where += ' OR '
                break
        }

        where += condition.left_br ? ' ( ' : ''

        let field = fields[condition.fieldIndex]

        let [table, fname] = field.name.split('.')

        if (table in tables) {
            tables.push(table)
        }

        let val1 = '', val2 = ''

        switch (field.fieldType) {
            case "text":
                if (condition.operand === "start") {
                    val1 = `'${condition.value_1.toUpperCase()}%'`
                } else if (condition.operand === "end") {
                    val1 = `'%${condition.value_1.toUpperCase()}'`
                } else if (condition.operand === "match") {
                    val1 = `'%${condition.value_1.toUpperCase()}%'`
                } else {
                    val1 = `'${condition.value_1.toUpperCase()}'`
                }
                break;
            case "date":
            case "datetime":
                val1 = `'${condition.value_1}'`
                break
            default:
                val1 = condition.value_1
                val2 = condition.value_2

        }

        switch (condition.operand) {
            case "equal":
                if (field.fieldType == 'text')
                    where += 'UPPER(' + fname + ') = ' + val1
                else
                    where += fname + ' = ' + val1
                break
            case "not equal":
                where += fname + ' <> ' + val1
                break
            case "more":
                where += fname + ' > ' + val1
                break
            case "more equal":
                where += fname + ' >= ' + val1
                break
            case "less":
                where += fname + ' < ' + val1
                break
            case "less equal":
                where += fname + ' <= ' + val1
                break
            case "between":
                where += fname + ' BETWEEN ' + val1 + ' AND ' + val2
                break
            case "start":
                where += 'UPPER(' + fname + ') LIKE ' + val1
                break
            case "end":
                where += 'UPPER(' + fname + ') LIKE ' + val1
                break
            case "match":
                where += 'UPPER(' + fname + ') LIKE ' + val1
                break
        }
        where += condition.right_br ? ' ) ' : ''

    }

    from += tables.join(', ')

    const sql = select + from + where

    return sql
}

export async function fillEmployees(employeesWithoutData: EmployeeType[]) {
    let employees: EmployeeType[] = []

    for (let e of employeesWithoutData) {
        let result = await getEmployee(e.id)
        if (result.employee) {
            employees.push(result.employee as EmployeeType)
        }
    }

    return employees
}

export function sortData<EmployeeType>(
    data: EmployeeType[],
    fields: FieldType[],
): EmployeeType[] {
    if (!fields.length) return data

    return [...data].sort((a, b) => {
        for (const { name, fieldType } of fields) {
            let fieldName = name.split(".")[1]
            const valueA = (a as unknown as Record<string, unknown>)[fieldName]
            const valueB = (b as unknown as Record<string, unknown>)[fieldName]

            if (valueA == null && valueB == null) continue
            if (valueA == null) return 1
            if (valueB == null) return -1

            let result = 0


            if (fieldType === "text") {
                result = (valueA as string).localeCompare((valueB as string), 'ru')
            } else if (fieldType === "number") {
                result = (valueA as number) - (valueB as number)
            } else if (fieldType === "dict") {
                let dictField = fieldName.substring(0, fieldName.length - 3) + "_name"
                const valueA = (a as unknown as Record<string, unknown>)[dictField]
                const valueB = (b as unknown as Record<string, unknown>)[dictField]
                result = (valueA as string).localeCompare((valueB as string), 'ru')
            } else if (fieldType === "date" || fieldType === "datetime") {
                const valA = new Date(valueA as string).getTime()
                const valB = new Date(valueB as string).getTime()
                result = valA - valB
            } else {
                result = (valueA as string).localeCompare((valueB as string), 'ru')
            }

            if (result !== 0) return result
        }

        return 0
    })
}

export async function exportTable(employees: EmployeeType[], query: QueryType): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Отчёт');

    let columns: ExcelJS.CellValue[] = []

    //headers
    query.tableFields.forEach((field) => {
        columns.push(field.title)
    })
    sheet.addRow(columns)

    //export data
    for (let employee of employees) {
        columns = []
        for (let field of query.tableFields) {
            let fieldName = field.name.split(".")[1]
            let value = employee
                ? employee[fieldName as keyof typeof employee]
                : ''

            if (field.fieldType === "dict") {
                let dictField = fieldName.substring(0, fieldName.length - 3) + "_name"
                value = employee
                    ? employee[dictField as keyof typeof employee]
                    : ''
            }
            columns.push(value)
        }
        sheet.addRow(columns)
    }

    const buffer: ExcelJS.Buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
}