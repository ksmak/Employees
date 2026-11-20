'use client'

import { FormState } from "@/app/lib/actions"
import clsx from "clsx"

interface MessageLabelProps {
    state: FormState,
}

export default function MessageLabel({
    state,
}: MessageLabelProps) {
    return (
        <div
            className={clsx("grow text-center text-xs text-red-600 font-medium",
                {
                    "text-blue-600": state.success,
                    "text-red-600": !state.success
                },
            )}
        >
            {state?.message}
        </div>
    )
}