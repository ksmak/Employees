'use client'

import clsx from "clsx"

interface TextProps {
    children: string,
    danger?: boolean,
}

export default function Text({
    children,
    danger,
    ...otherProps
}: TextProps) {
    return (
        <div className={clsx("text-gray-600 text-xs", { "text-red-600": danger })} {...otherProps}>
            {children}
        </div>
    )
}