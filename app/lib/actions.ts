"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { execute, fetchAll, fetchFirst } from "./database";
import { DictionaryType, EmployeeType, FormState, QueryType, SearchParamsType, SignInFormState, UserType } from "./types";
import { z } from "zod"
import { employeeSchema, signInSchema } from "./zod";
import { auth, signIn } from "./auth";
import { AuthError } from "next-auth";

export async function login(
    initialState: SignInFormState,
    formData: FormData
): Promise<SignInFormState> {
    const rawData = {
        email: formData.get('email'),
        password: formData.get('password'),
    }

    const validation = signInSchema.safeParse(rawData)

    if (!validation.success) {
        return {
            success: false,
            errors: z.flattenError(validation.error).fieldErrors,
            message: "Проверьте правильность заполнения формы!",
            values: {
                email: rawData.email as string
            }
        }
    }

    try {
        await signIn("credentials", {
            email: validation.data.email,
            password: validation.data.password,
            redirect: false,
        })

        return {
            success: true
        }

    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                case "CallbackRouteError":
                    return {
                        success: false,
                        message: "Неверные данные!",
                        values: {
                            email: validation.data.email
                        }
                    }
                default:
                    return {
                        success: false,
                        message: "Неизвестная ошибка!",
                        values: {
                            email: validation.data.email
                        }
                    }
            }
        }
        throw error
    }
}

export async function getUser(email: string) {
    let sql = `SELECT * FROM users WHERE email = ?`

    try {
        const user = await fetchFirst<UserType>(sql, [email])

        return {
            user: user
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function getEmployee(id: number) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    let sql = `
        SELECT 
          employees.*, 
          genders.name AS gender_name,
          departments.name AS department_name, 
          managements.name AS management_name, 
          positions.name AS position_name
        FROM employees
        LEFT JOIN genders ON employees.gender_id = genders.id
        LEFT JOIN departments ON employees.department_id = departments.id
        LEFT JOIN managements ON employees.management_id = managements.id
        LEFT JOIN positions ON employees.position_id = positions.id WHERE employees.id = ?`;

    try {
        const data = await fetchFirst<EmployeeType>(sql, [id]);
        return {
            employee: data
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function deleteEmployee(id: number) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    if (!(session.user.role === "admin" || session.user.role === "editor")) {
        return {
            error: "Ошибка! Недостаточно прав."
        }
    }

    let sql = `DELETE FROM employees WHERE id = ?`;

    try {
        await execute(sql, [id]);

        revalidatePath('/employees')
        redirect('/employees')

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function updateEmployee(initialState: FormState, formData: FormData) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    if (!(session.user.role === "admin" || session.user.role === "editor")) {
        return {
            error: "Ошибка! Недостаточно прав."
        }
    }

    const rawData = {
        employeeId: formData.get('employeeId'),
        surname: formData.get('surname'),
        name: formData.get('name'),
        middlename: formData.get('middlename'),
        birthdate: formData.get('birthdate'),
        gender_id: formData.get('gender_id'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        department_id: formData.get('department_id'),
        management_id: formData.get('management_id'),
        position_id: formData.get('position_id'),
    }

    const result = employeeSchema.safeParse(rawData)

    if (!result.success) {
        return {
            errors: z.flattenError(result.error).fieldErrors,
            message: "Проверьте правильность заполнения формы",
        }
    }

    let sql, params

    if (!rawData.employeeId) {
        sql = `
          INSERT INTO employees(
            surname, 
            name, 
            middlename, 
            birthdate, 
            gender_id, 
            email, 
            phone, 
            address, 
            department_id, 
            management_id, 
            position_id
          ) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `

        params = [
            rawData.surname,
            rawData.name,
            rawData.middlename,
            rawData.birthdate,
            rawData.gender_id,
            rawData.email,
            rawData.phone,
            rawData.address,
            rawData.department_id,
            rawData.management_id,
            rawData.position_id,
        ]
    } else {
        sql = `
          UPDATE employees SET
            surname = ?,
            name = ?,
            middlename = ?,
            birthdate = ?,
            gender_id = ?,
            email = ?,
            phone = ?,
            address = ?,
            department_id = ?,
            management_id = ?,
            position_id = ?
          WHERE id = ?
        `
        params = [
            rawData.surname,
            rawData.name,
            rawData.middlename,
            rawData.birthdate,
            rawData.gender_id,
            rawData.email,
            rawData.phone,
            rawData.address,
            rawData.department_id,
            rawData.management_id,
            rawData.position_id,
            rawData.employeeId,
        ]
    }

    try {
        await execute(sql, params);

        revalidatePath('/employees')

        return {
            success: true,
            message: 'Данные успешно сохранены'
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function getEmployees(params: SearchParamsType) {
    let sql = `
        SELECT 
          employees.*, 
          genders.name AS gender_name,
          departments.name AS department_name, 
          managements.name AS management_name, 
          positions.name AS position_name
        FROM employees
        LEFT JOIN genders ON employees.gender_id = genders.id
        LEFT JOIN departments ON employees.department_id = departments.id
        LEFT JOIN managements ON employees.management_id = managements.id
        LEFT JOIN positions ON employees.position_id = positions.id
      `;

    let sqlTotal = `SELECT COUNT(id) as row_count FROM employees`;

    //filtering
    if (params.surname ||
        params.name ||
        params.middlename ||
        params.department ||
        params.management ||
        params.position
    ) {
        const conditions: string[] = [];

        if (params.surname) {
            conditions.push(`employees.surname LIKE '${params.surname}%'`);
        }
        if (params.name) {
            conditions.push(`employees.name LIKE '${params.name}%'`);
        }
        if (params.middlename) {
            conditions.push(`employees.middlename LIKE '${params.middlename}%'`);
        }
        if (params.department) {
            conditions.push(`employees.department_id = ${params.department}`);
        }
        if (params.management) {
            conditions.push(`employees.management_id = ${params.management}`);
        }
        if (params.position) {
            conditions.push(`employees.position_id = ${params.position}`);
        }

        sql += " WHERE " + conditions.join(" AND ");
        sqlTotal += " WHERE " + conditions.join(" AND ");
    }

    //ordering
    if (params.sortField) {
        sql += ` ORDER BY ${params.sortField} ${params.sort}`
    }

    //pagination
    const numberOfRows = 25
    const startingRow = (Number(params.page) - 1) * numberOfRows
    sql += ` LIMIT ${numberOfRows} OFFSET ${startingRow}`

    console.log(sql)

    try {
        const data = await fetchAll<EmployeeType>(sql);
        const totalData = await fetchAll<{ row_count: number }>(sqlTotal);
        const rowCount = totalData[0].row_count;
        const totalPages = Math.ceil(rowCount / numberOfRows);
        const totals = rowCount;
        return {
            employees: data, totalPages, totals
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function getAllDictionaries() {
    const [gendersRes, departmentsRes, managementsRes, positionsRes] =
        await Promise.all([
            getDictionary('genders'),
            getDictionary('departments'),
            getDictionary('managements'),
            getDictionary('positions'),
        ])

    if (
        gendersRes.error ||
        departmentsRes.error ||
        managementsRes.error ||
        positionsRes.error
    ) {
        throw new Error('Ошибка загрузки справочников')
    }

    return {
        genders: gendersRes.dictionary || [],
        departments: departmentsRes.dictionary || [],
        managements: managementsRes.dictionary || [],
        positions: positionsRes.dictionary || [],
    }
}

export async function getDictionary(tablename: string) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    let sql = `
        SELECT * FROM ${tablename}
    `
    try {
        const data = await fetchAll<DictionaryType>(sql, [])
        return {
            dictionary: data
        }
    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function updateDictionary(tablename: string, id: number | null, value: string) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    if (!(session.user.role === "admin" || session.user.role === "editor")) {
        return {
            error: "Ошибка! Недостаточно прав."
        }
    }

    let sql, params

    if (!id) {
        sql = `
            INSERT INTO ${tablename}(name) VALUES( ? )
        `
        params = [value]
    } else {
        sql = `
            UPDATE ${tablename} SET name = ? WHERE id = ?
        `
        params = [value, id]
    }

    try {
        execute(sql, params)

        revalidatePath(`/dictionaries?dict=${tablename}`)

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function deleteDictionary(tablename: string, id: number) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    if (!(session.user.role === "admin" || session.user.role === "editor")) {
        return {
            error: "Ошибка! Недостаточно прав."
        }
    }

    let sql = `DELETE FROM ${tablename} WHERE id = ?`;

    try {
        await execute(sql, [id]);

        revalidatePath(`/dictionaries?dict=${tablename}`)

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function getEmployeesByQuery(sql: string) {
    try {
        const data = await fetchAll<EmployeeType>(sql, [])
        return {
            employees: data
        }
    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function updateQueryItem(query: QueryType) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    if (!(session.user.role === "admin" || session.user.role === "editor")) {
        return {
            error: "Ошибка! Недостаточно прав."
        }
    }

    let sql, params

    if (!query.id) {
        sql = `
            INSERT INTO queries(name, conditions, sort_fields, table_fields) 
            VALUES( ?, ?, ?, ? )
            RETURNING *;
        `
        params = [
            query.name,
            JSON.stringify(query.conditions),
            JSON.stringify(query.sortFields),
            JSON.stringify(query.tableFields)
        ]
    } else {
        sql = `
            UPDATE queries SET
                name = ?, 
                conditions = ?,
                sort_fields = ?,
                table_fields = ?
            WHERE id = ?
            RETURNING *;
        `
        params = [
            query.name,
            JSON.stringify(query.conditions),
            JSON.stringify(query.sortFields),
            JSON.stringify(query.tableFields),
            query.id,
        ]
    }


    try {
        const result = await execute<{
            id: number,
            name: string,
            conditions: string,
            sort_fields: string,
            table_fields: string,
            created_at: string,
            updated_at: string,

        }>(sql, params)

        let query: QueryType = {
            id: result?.id,
            name: result?.name || '',
            conditions: JSON.parse(result?.conditions || "[]"),
            sortFields: JSON.parse(result?.sort_fields || "[]"),
            tableFields: JSON.parse(result?.table_fields || "[]"),
            created_at: result?.created_at,
            updated_at: result?.updated_at,
        }

        revalidatePath('/queries')

        return {
            data: query,
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function getQueryItem(id: number) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    let sql = "SELECT * FROM queries WHERE id = ? "
    let params = [id]
    try {
        const result = await fetchFirst<{
            id: number,
            name: string,
            conditions: string,
            sort_fields: string,
            table_fields: string,
            created_at: string,
            updated_at: string,

        }>(sql, params)

        let query: QueryType = {
            id: result?.id,
            name: result?.name || '',
            conditions: JSON.parse(result?.conditions || "[]"),
            sortFields: JSON.parse(result?.sort_fields || "[]"),
            tableFields: JSON.parse(result?.table_fields || "[]"),
            created_at: result?.created_at,
            updated_at: result?.updated_at,
        }

        return {
            data: query,
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function deleteQueryItem(id: number) {
    const session = await auth()
    if (!session?.user) {
        return {
            error: "Ошибка! Пользователь не авторизован."
        }
    }

    if (!(session.user.role === "admin" || session.user.role === "editor")) {
        return {
            error: "Ошибка! Недостаточно прав."
        }
    }

    let sql = "DELETE FROM queries WHERE id = ?"

    try {
        await execute(sql, [id]);

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}

export async function getQueries() {
    let sql = "SELECT * FROM queries"
    try {
        const result = await fetchAll<{
            id: number,
            name: string,
            conditions: string,
            sort_fields: string,
            table_fields: string,
            created_at: string,
            updated_at: string,

        }>(sql, [])

        const data: QueryType[] = result.map((item) => {
            return {
                id: item?.id,
                name: item?.name || '',
                conditions: JSON.parse(item?.conditions || "[]"),
                sortFields: JSON.parse(item?.sort_fields || "[]"),
                tableFields: JSON.parse(item?.table_fields || "[]"),
                created_at: item?.created_at,
                updated_at: item?.updated_at,
            }
        })

        return {
            queries: data
        }

    } catch (error) {
        return {
            error: error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка"
        }
    }
}