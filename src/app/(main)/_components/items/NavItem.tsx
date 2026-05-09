"use client"

import Link from "next/link"


interface Props {
    href: string
    name: string
    css?: string
}

export default function NavItem({
    href,
    name,
    css = 'group-hover:border-yellow-200 group-hover:text-yellow-200',
}: Props) {
    return (
        <>
            <Link href={href} className='group'>
                <li className={`font-medium transition__effect border-b-2
            border-b-transparent ${css}`}>
                    {name}
                </li>
            </Link>
        </>
    )
}
