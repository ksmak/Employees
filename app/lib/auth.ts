import bcrypt from "bcryptjs"
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { getUser } from "./actions"
import { signInSchema } from "./zod"

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email", required: true },
                password: { label: "Password", type: "password", required: true },
            },
            authorize: async (credentials) => {
                const validation = signInSchema.safeParse(credentials)

                if (!validation.success) {
                    throw new Error()
                }

                const result = await getUser(validation.data.email)

                if (result.error || !result.user) {
                    throw new Error()
                }

                if (!bcrypt.compareSync(validation.data.password, result.user.password)) {
                    throw new Error()
                }

                return result.user
            },
        })
    ],
    pages: {
        signIn: "/signin"
    },
    callbacks: {
        jwt: ({ token, user }) => {
            if (user) token.role = user.role
            return token
        },
        session: ({ session, token }) => {
            session.user.role = token.role ?? "reader"
            return session
        },
        authorized: async ({ auth }) => {
            // Logged in users are authenticated, otherwise redirect to login page
            return !!auth
        },
    },
})