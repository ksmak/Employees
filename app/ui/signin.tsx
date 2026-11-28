'use client'

import { useActionState, useEffect } from "react"
import { login } from "@/app/lib/actions"
import { SignInFormState } from "@/app/lib/types"
import Button from "./button"
import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"

export function SignIn() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const callbackUrl = searchParams.get('callbackUrl') || '/employees'
    const initialState: SignInFormState = { success: false }
    const [state, action, pending] = useActionState(login, initialState)

    useEffect(() => {
        if (state.success) {
            router.push(callbackUrl)
        }
    }, [state])

    return (
        <form action={action} className="bg-gray-200 mx-auto mt-24 px-5 py-8 border border-gray-600 rounded-sm w-96">
            <div className='mb-5 text-red-600 text-xs text-center'>{state?.message}</div>
            <div className="flex flex-col gap-1 w-full text-xs">
                <div className="flex flex-col gap-1">
                    <label className="ml-1" htmlFor="email">Email</label>
                    <input
                        className="bg-white p-1 border border-gray-600 rounded-sm focus:outline-none"
                        type="text"
                        id="email"
                        name="email"
                        defaultValue={state?.values?.email || ''}
                        disabled={pending}
                    />
                    <div className='ml-1 text-red-600 text-xs'>{state?.errors?.email}</div>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="ml-1" htmlFor="password">Пароль</label>
                    <input
                        className="bg-white p-1 border border-gray-600 rounded-sm focus:outline-none"
                        type="password"
                        id="password"
                        name="password"
                        disabled={pending}
                    />
                    <div className='ml-1 text-red-600 text-xs'>{state?.errors?.password}</div>
                </div>
                <div className="mx-auto mt-5">
                    <Button primary type="submit" disabled={pending}>
                        Войти в систему
                    </Button>
                </div>
            </div>
        </form>
    )
}