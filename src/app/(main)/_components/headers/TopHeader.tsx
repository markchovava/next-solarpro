
import ItemIcon from '../items/ItemIcon'
import { AppInfoData } from '../../_data/sample/AppInfoData'
import ItemIconLink from '../items/ItemIconLink'

export default function TopHeader() {
  return (
    <>
    <header className='w-full bg__primary text-white'>
        <section className='container__primary flex items-center justify-between py-3'>
            <ul className=' flex justify-start items-center gap-4 text-sm'>
                <ItemIcon iconType='email' name={AppInfoData.email} />
                <ItemIcon iconType='phone' name={AppInfoData.phone} />
            </ul>

            <nav className='flex items-center justify-end gap-3'>
                {AppInfoData.socialinks.map((i, key) => (
                    <ItemIconLink 
                        key={key} 
                        iconType={i.type} 
                        href={i.url} 
                    />
                ))}
            </nav>
        </section>
    </header>
    </>
  )
}
