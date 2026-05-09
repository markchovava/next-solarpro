"use client"

import Link from "next/link"
import IconDefault from "../icons/IconDefault"



interface Props{
    iconType: string
    href: string
}

export default function ItemIconLink({
    iconType, 
    href
}: Props) {
  return (
    <Link
        href={href} 
        target='_blank' 
        className='group'>
        <IconDefault 
            type={iconType} 
            css='group-hover:scale-110 transition__effect' />
    </Link>         
  )
}
