"use client"
import Logo from '../logos/Logo'
import NavItem from '../items/NavItem'
import { NavData } from '../../_data/sample/NavData'
import ButtonMenu from '../buttons/ButtonMenu'
import { useNavStore } from '../../_data/store/useNavStore'
import MainHeaderResponsive from './MainHeaderResponsive'
import TopHeader from './TopHeader'
import Banner from '../banners/Banner'



export default function MainHeader() {
    const { isMenu, setIsMenu } = useNavStore()
  return (
   <>
        <TopHeader />
        <header className={`relative w-full h-150 bg-linear-to-br 
        from-green-500 to-green-950 text-white`}>
            <div className='w-full h-full absolute-50'>
                <Banner />
            </div>

           {/* Change 'relative' to 'absolute' and ensure 'top-0' is active */}
<div className='absolute top-0 left-0 z-50 w-full'>
    <nav className='hidden container__primary lg:flex items-center justify-between py-3'>
        <Logo />
        <ul className='flex justify-end items-center gap-5'>
            {NavData.map((i, key) => (
                <NavItem 
                    key={key} 
                    href={i.href} 
                    name={i.name} />
            ))}
        </ul>
    </nav>
    <section className='lg:hidden container__primary flex items-center justify-between py-3'>
        <Logo />
        <ButtonMenu 
            css="text-white"
            status={isMenu} 
            onClick={() => setIsMenu(!isMenu)} />
    </section>
    <MainHeaderResponsive />
</div>


        </header>

    </>
  )
}
