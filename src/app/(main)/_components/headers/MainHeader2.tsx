"use client"
import Logo from '../logos/Logo'
import { NavData } from '../../_data/sample/NavData'
import NavItem from '../items/NavItem'
import ButtonMenu from '../buttons/ButtonMenu'
import MainHeaderResponsive from './MainHeaderResponsive'
import { useNavStore } from '../../_data/store/useNavStore'
import Logo2 from '../logos/Logo2'
import TopHeader from './TopHeader'




export default function MainHeader2() {
    const { isMenu, setIsMenu } = useNavStore()
    return (
        <>
            <TopHeader />
            <header className='border-b border-gray-200'>
                <nav className='hidden container__primary lg:flex items-center justify-between py-3'>
                    <Logo2 />
                    <ul className='flex justify-end items-center gap-5'>
                        {NavData.map((i, key) => (
                            <NavItem
                                key={key}
                                css='group-hover:border-yellow-600 group-hover:text-yellow-600'
                                href={i.href}
                                name={i.name} />
                        ))}
                    </ul>
                </nav>
            </header>

            <section className='border-b border-gray-200 lg:hidden container__primary flex items-center justify-between py-3'>
                <Logo2 />
                <ButtonMenu
                    css="text-green-800"
                    status={isMenu}
                    onClick={() => setIsMenu(!isMenu)} />
            </section>

            <MainHeaderResponsive />
        </>
    )
}
