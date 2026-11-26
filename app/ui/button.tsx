'use client'

import clsx from "clsx"

type ButtonOwnProps<E extends React.ElementType = React.ElementType> = {
    children: string | React.ReactNode,
    primary?: boolean
    secondary?: boolean
    danger?: boolean
    as?: E
}

type ButtonProps<E extends React.ElementType> = ButtonOwnProps<E> & Omit<React.ComponentProps<E>, keyof E>

const defaultElement = 'button'

export default function Button<E extends React.ElementType = typeof defaultElement>({
    children,
    primary,
    secondary,
    danger,
    as,
    ...otherProps
}: ButtonProps<E>) {

    const TagName = as || defaultElement

    return (
        <TagName
            className={clsx("px-2 py-1 border rounded-xs text-xs hover:cursor-pointer",
                {
                    "bg-blue-300 hover:bg-blue-300 border-blue-600": primary,
                    "bg-gray-300 hover:bg-gray-300 border-gray-600": secondary,
                    "bg-red-300 hover:bg-red-300 border-gray-600": danger,
                },

            )}
            {...otherProps}
        >
            {children}
        </TagName>
    )
}