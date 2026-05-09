"use client"

import IconDefault from "../icons/IconDefault"


interface Props {
    name: string
    type?: 'submit' | 'button' | 'reset'
}

export default function ButtonMore({ name, type = 'button' }: Props) {
    return (
        <button
            type={type}
            className="group h-14 text-white bg-emerald-700 hover:drop-shadow-lg flex rounded-full px-5 py-2 cursor-pointer items-center justify-center gap-2 border-gray-300 border">
            {name}
            <span className="w-8 h-8 flex items-center justify-center rounded-full overflow-hidden bg-emerald-900">
                <IconDefault
                    type="upright"
                    css="transition__effect group-hover:scale-110 text-white" />
            </span>
        </button>
    )
}
