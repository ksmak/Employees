'use client'

import { FormState } from "@/app/lib/actions"
import { Dictionaries, DictionaryType, EmployeeType } from "@/app/lib/types"

interface EmployeeFormProps {
    employee: EmployeeType | undefined,
    action: (payload: FormData) => void,
    state: FormState,
    edit: boolean,
    pending: boolean,
    data: Dictionaries | null,
}

export default function EmployeeForm({
    employee,
    action,
    state,
    edit,
    pending,
    data,
}: EmployeeFormProps) {
    return (
        <form id="formEmployee" name="formEmployee" action={action}>
            <input
                type="hidden"
                name="employeeId"
                defaultValue={employee?.id}
            />
            <fieldset className="text-xs w-full border border-gray-300 rounded-sm p-2">
                <legend className="font-medium">
                    Персональные данные
                </legend>
                <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="surname">Фамилия</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.surname}
                            type="text"
                            id="surname"
                            name="surname"
                            required
                            disabled={!edit || pending}
                        />
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.surname}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="name">Имя</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.name}
                            type="text"
                            id="name"
                            name="name"
                            required
                            disabled={!edit || pending}
                        />
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.name}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="middlename">Отчество</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.middlename}
                            type="text"
                            id="middlename"
                            name="middlename"
                            disabled={!edit || pending}
                        />
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.middlename}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="birthdate">Дата рождения</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.birthdate}
                            type="date"
                            id="birthdate"
                            name="birthdate"
                            disabled={!edit || pending}
                        />
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.birthdate}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="gender">Пол</label>
                        <select
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.gender_id}
                            id="gender_id"
                            name="gender_id"
                            required
                            disabled={!edit || pending}
                        >
                            <option value="">-</option>
                            {data?.genders.map((gender: DictionaryType) => (
                                <option key={gender.id} value={String(gender.id)}>{gender.name}</option>
                            ))}
                        </select>
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.gender_id}</div>
                    </div>
                </div>
            </fieldset>
            <fieldset className="mt-1 text-xs w-full border border-gray-300 rounded-sm p-2">
                <legend className="font-medium">
                    Контакты
                </legend>
                <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="phone">Телефон</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.phone}
                            type="text"
                            id="phone"
                            name="phone"
                            disabled={!edit || pending}
                        />
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.phone}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="address">Адрес</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.address}
                            type="text"
                            id="address"
                            name="address"
                            disabled={!edit || pending}
                        />
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.email}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="email">Email</label>
                        <input
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.email}
                            type="text"
                            id="email"
                            name="email"
                            disabled={!edit || pending}
                        />
                    </div>
                </div>
            </fieldset>
            <fieldset className="mt-1 text-xs w-full border border-gray-300 rounded-sm p-2">
                <legend className="font-medium">
                    Должность
                </legend>
                <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="management_id">Подразделение</label>
                        <select
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.management_id}
                            id="management_id"
                            name="management_id"
                            required
                            disabled={!edit || pending}
                        >
                            <option value="">-</option>
                            {data?.managements.map((management: DictionaryType) => (
                                <option key={management.id} value={String(management.id)}>{management.name}</option>
                            ))}
                        </select>
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.management_id}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="department_id">Управление</label>
                        <select
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.department_id}
                            id="department_id"
                            name="department_id"
                            required
                            disabled={!edit || pending}
                        >
                            <option value="">-</option>
                            {data?.departments.map((department: DictionaryType) => (
                                <option key={department.id} value={String(department.id)}>{department.name}</option>
                            ))}
                        </select>
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.department_id}</div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="ml-1" htmlFor="position_id">Должность</label>
                        <select
                            className={`border border-gray-300 rounded-sm p-1 focus:outline-none ${edit && "text-blue-600"}`}
                            defaultValue={employee?.position_id}
                            id="position_id"
                            name="position_id"
                            required
                            disabled={!edit || pending}
                        >
                            <option value="">-</option>
                            {data?.positions.map((position: DictionaryType) => (
                                <option key={position.id} value={String(position.id)}>{position.name}</option>
                            ))}
                        </select>
                        <div className='ml-1 text-xs text-red-600'>{state?.errors?.position_id}</div>
                    </div>
                </div>
            </fieldset>
        </form>
    )
}