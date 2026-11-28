import Logo from "@/app/ui/header/logo"
import UserInfo from "@/app/ui/header/user_info"
import Menu from "@/app/ui/header/menu"
import { SessionProvider } from "next-auth/react"

export default function Header() {
    return (
        <header className="flex justify-between items-center bg-gray-200 px-4 border-gray-300 border-b h-15 shrink-0">
            <Logo />
            <Menu />
            <UserInfo />
        </header >
    )
}