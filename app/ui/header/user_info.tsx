'use client';

import { useSession, signOut } from "next-auth/react";

export default function UserInfo() {
    const session = useSession()

    return (
        <div className="flex flex-col items-end">
            <div className="font-medium text-gray-800 text-xs">{session.data?.user?.email}</div>
            {session.data?.user && <button
                className="text-gray-600 text-xs underline hover:cursor-pointer"
                onClick={() => signOut()}
            >
                Выйти
            </button>}
        </div>
    );
}