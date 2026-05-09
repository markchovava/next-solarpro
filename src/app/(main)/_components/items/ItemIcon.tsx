"use client"

import IconDefault from "../icons/IconDefault"



interface Props{
    iconType: string
    name: string
}

export default function ItemIcon({
    iconType, 
    name
}: Props) {
  return (
    <li className='flex items-center justify-start gap-2'>
        <IconDefault type={iconType} css='text-md' />
        {name}
    </li>              
  )
}
