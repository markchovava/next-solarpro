'use client'
import { useState } from 'react'
import { motion } from 'motion/react'
import MainHeader2 from '../_components/headers/MainHeader2'
import PageBanner from '../_components/banners/PageBanner'
import Title from '../_components/titles/Title'
import { PackageData } from '../_data/sample/PackageData'
import CTABannerSection from '../_components/sections/CTABannerSection'
import IconDefault from '../_components/icons/IconDefault'
import Link from 'next/link'
import { AppInfoData } from '../_data/sample/AppInfoData'

const highlights = [
    { icon: 'solar', label: 'All-weather panels' },
    { icon: 'solar-roof', label: 'Lithium batteries' },
    { icon: 'solar-power', label: 'Hybrid inverters' },
    { icon: 'star', label: 'Full accessories kit' },
]

export default function ProductPage() {
    const [selected, setSelected] = useState<number | null>(null)

    return (
        <>
            <MainHeader2 />
            <PageBanner
                title='Solar Packages'
                subtitle='From compact starter systems to heavy-duty full-home installs — find the right package for your energy needs and budget.'
                breadcrumbs={[{ name: 'Our Products', href: '/product' }]}
            />

            <section className='w-full py-16 bg-emerald-50'>
                <div className='container__primary grid lg:grid-cols-4 grid-cols-2 gap-6'>
                    {highlights.map((h, key) => (
                        <div key={key} className='flex items-center gap-3 bg-white rounded-xl p-4 drop-shadow-sm'>
                            <div className='w-10 h-10 rounded-lg bg-emerald-700 flex items-center justify-center shrink-0'>
                                <IconDefault type={h.icon} css='text-lg text-white' />
                            </div>
                            <span className='text-gray-700 font-medium text-sm'>{h.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className='w-full py-24'>
                <div className='container__primary'>
                    <div className='mb-10 text-center'>
                        <Title pos='center' subtitle='All Packages' title='Choose Your Power Level' />
                        <p className='text-gray-500 font-light max-w-xl mx-auto mt-2 text-sm'>
                            All packages include Protection Kit, Mounting Kit, Trunkings and Accessories. Prices are indicative — contact us for a custom quote.
                        </p>
                    </div>

                    <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6'>
                        {PackageData.map((p, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                                className={`group flex flex-col justify-between bg-white rounded-2xl overflow-hidden drop-shadow-sm border transition-all duration-300 cursor-pointer ${selected === i ? 'border-emerald-600 drop-shadow-lg ring-2 ring-emerald-200' : 'border-gray-100 hover:border-emerald-300 hover:drop-shadow-md'}`}
                                onClick={() => setSelected(selected === i ? null : i)}>
                                <div>
                                    <div className='w-full py-5 px-6 bg-emerald-700 flex items-center justify-between'>
                                        <h3 className='text-white font-serif text-xl'>{p.name}</h3>
                                        <div className='w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center'>
                                            <IconDefault type='solar' css='text-white text-sm' />
                                        </div>
                                    </div>
                                    <div className='package__primary px-6 py-5 text-gray-600 font-light'>
                                        {p.details}
                                    </div>
                                </div>

                                <div className='px-6 py-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3'>
                                    <div>
                                        <p className='text-xs text-gray-400 mb-0.5'>From</p>
                                        <p className='text-3xl font-bold text-gray-800'>{p.price}</p>
                                    </div>
                                    <Link
                                        href={`https://wa.me/${AppInfoData.phone.replace(/\D/g, '')}?text=I'm interested in the ${encodeURIComponent(p.name)} package`}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        onClick={e => e.stopPropagation()}
                                        className='flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 transition__effect text-white text-xs px-4 py-2.5 rounded-full shrink-0'>
                                        <IconDefault type='whatsapp' css='text-base' />
                                        Order Now
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className='mt-10 bg-emerald-50 rounded-2xl p-8 flex lg:flex-row flex-col items-center justify-between gap-4'>
                        <div>
                            <h4 className='font-serif text-2xl text-gray-800 mb-1'>Need a custom system?</h4>
                            <p className='text-gray-500 font-light text-sm'>
                                We design bespoke solar solutions for large homes, businesses, farms, and industrial sites. Tell us your requirements.
                            </p>
                        </div>
                        <Link href='/contact'>
                            <button type='button' className='shrink-0 flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 transition__effect text-white px-6 py-3.5 rounded-full text-sm font-medium cursor-pointer'>
                                Get a Custom Quote
                                <IconDefault type='upright' css='text-base' />
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            <CTABannerSection />
        </>
    )
}
