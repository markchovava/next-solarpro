'use client'
import { useState } from 'react'
import { motion } from 'motion/react'
import MainHeader2 from '../_components/headers/MainHeader2'
import PageBanner from '../_components/banners/PageBanner'
import Title from '../_components/titles/Title'
import { SolarServicesData } from '../_data/sample/ServiceData'
import CTABannerSection from '../_components/sections/CTABannerSection'
import IconDefault from '../_components/icons/IconDefault'
import Link from 'next/link'

const categories = ['All', 'Residential', 'Industrial', 'Technology', 'Agriculture', 'Professional Services', 'Maintenance']

const categoryColors: Record<string, string | undefined> = {
    Residential: 'bg-emerald-100 text-emerald-700',
    Industrial: 'bg-blue-100 text-blue-700',
    Technology: 'bg-purple-100 text-purple-700',
    Agriculture: 'bg-lime-100 text-lime-700',
    'Professional Services': 'bg-amber-100 text-amber-700',
    Maintenance: 'bg-orange-100 text-orange-700',
}

const cardBgs = ['bg-emerald-50', 'bg-green-50', 'bg-emerald-100', 'bg-green-100', 'bg-teal-50', 'bg-emerald-50', 'bg-green-50', 'bg-teal-100', 'bg-green-50', 'bg-emerald-50']

export default function ServicePage() {
    const [active, setActive] = useState('All')

    const filtered = active === 'All' ? SolarServicesData : SolarServicesData.filter(s => s.category === active)

    return (
        <>
            <MainHeader2 />
            <PageBanner
                title='Our Services'
                subtitle='From residential rent-to-buy solar to large-scale commercial installations — we have a solution for every energy need.'
                breadcrumbs={[{ name: 'Our Services', href: '/service' }]}
            />

            <section className='w-full py-24'>
                <div className='container__primary'>
                    <div className='mb-10 flex lg:flex-row flex-col lg:items-center items-start justify-between gap-4'>
                        <Title pos='left' subtitle='All Services' title='What We Offer' />
                        <div className='flex flex-wrap gap-2'>
                            {categories.map((c, key) => (
                                <button
                                    key={key}
                                    type='button'
                                    onClick={() => setActive(c)}
                                    className={`text-xs px-4 py-2 rounded-full font-medium transition__effect cursor-pointer ${active === c ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-emerald-50'}`}>
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6'>
                        {filtered.map((s, i) => (
                            <motion.div
                                key={`${active}-${s.id}`}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
                                className={`group ${cardBgs[i % cardBgs.length]} rounded-2xl overflow-hidden hover:drop-shadow-lg transition__effect`}>
                                <div className='h-44 w-full' />
                                <div className='p-6'>
                                    <div className='flex items-start justify-between gap-2 mb-3'>
                                        <h3 className='font-serif text-xl text-gray-800 leading-tight'>{s.name}</h3>
                                        <span className={`shrink-0 text-xs px-2 py-1 rounded-full font-medium ${(s.category ? categoryColors[s.category] : undefined) ?? 'bg-gray-100 text-gray-600'}`}>
                                            {s.category}
                                        </span>
                                    </div>
                                    <p className='text-gray-500 font-light text-sm leading-relaxed mb-4'>{s.description}</p>
                                    <Link
                                        href='/contact'
                                        className='inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 text-sm font-medium transition__effect'>
                                        Get a Quote
                                        <IconDefault type='upright' css='text-base' />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABannerSection />
        </>
    )
}
