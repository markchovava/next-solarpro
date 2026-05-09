import React from 'react'
import Title from '../titles/Title'
import ButtonMore from '../buttons/ButtonMore'
import Link from 'next/link'
import Carousel from '../carousels/Carousel'
import { SolarServicesData } from '../../_data/sample/ServiceData'

export default function ServiceCarouselSection() {
    return (
        <section className='w-full pt-20 pb-24 bg-gray-50'>
            <div className='container__primary flex lg:flex-row flex-col lg:items-center items-start justify-between gap-2 mb-6'>
                <Title subtitle='Our Services' title='What we Offer as Services' />
                <Link href='/service'>
                    <ButtonMore name='View All' />
                </Link>
            </div>

            <div className='container__primary'>
                <Carousel data={SolarServicesData} />
            </div>

        </section>
    )
}
