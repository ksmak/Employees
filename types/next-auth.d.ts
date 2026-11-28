import { RoleType } from '@/app/lib/types';
import type { DefaultSession } from 'next-auth';
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
    interface User {
        role: RoleType
    }

    interface Session {
        user: {
            role: RoleType;
        } & DefaultSession['user'];
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        role?: RoleType
    }
}