export interface NavInterface {
    id: string | number
    name: string
    href: string
    isOpen: boolean
    item: NavInterface[]
}


export const NavEntity: NavInterface = {
    id: '', 
    name: '', 
    href: '', 
    isOpen: false, 
    item: []
}