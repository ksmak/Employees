import { z } from "zod"
import { UserType } from "./types";

export const signInSchema = z.object({
    email: z
        .email("Некорректный email")
        .min(1, "Email не должен быть пустым"),
    password: z.string()
        .min(1, "Пароль не должен быть пустым")
        .max(32, "Длина пароля не должна превышать больше 32 символа"),
})

export type SignInState = {
    user?: UserType;
    errors?: {
        email?: string[];
        password?: string[];
    },
    message?: string
}

export const employeeSchema = z.object({
    surname: z.string()
        .min(2, "Фамилия должна содержать минимум 2 символа"),

    name: z.string()
        .min(2, "Имя должно содержать минимум 2 символа"),

    middlename: z.string().optional(),

    birthdate: z.string()
        .min(1, "Укажите дату рождения"),

    gender_id: z.string().min(1, "Выберите пол"),

    email: z.email("Некорректный email"),

    phone: z.string()
        .min(10, "Некорректный номер телефона"),
    department_id: z.string().min(1, "Выберите отдел"),
    management_id: z.string().min(1, "Выберите управление"),
    position_id: z.string().min(1, "Выберите должность"),
});