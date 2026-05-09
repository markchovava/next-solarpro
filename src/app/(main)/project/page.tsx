'use client'
import { useState } from 'react'
import { motion } from 'motion/react'
import MainHeader2 from '../_components/headers/MainHeader2'
import PageBanner from '../_components/banners/PageBanner'
import Title from '../_components/titles/Title'
import { ProjectData } from '../_data/sample/ProjectData'
import CTABannerSection from '../_components/sections/CTABannerSection'
import StatsSection from '../_components/sections/StatsSection'
import IconDefault from '../_components/icons/IconDefault'

const categories = ['All', 'Residential', 'Commercial', 'Industrial', 'Agriculture', 'Technology']

export default function ProjectPage() {
    const [active, setActive] = useState('All')

    const filtered = active === 'All' ? ProjectData : ProjectData.filter(p => p.category === active)

    return (
        <>
            <MainHeader2 />
            <PageBanner
                title='Our Projects'
                subtitle='Real installations. Real results. A growing portfolio of homes, farms, schools, and businesses we have powered across Zimbabwe.'
                breadcrumbs={[{ name: 'Our Projects', href: '/project' }]}
            />

            <StatsSection />

            <section className='w-full py-24'>
                <div className='container__primary'>
                    <div className='mb-10 flex lg:flex-row flex-col lg:items-center items-start justify-between gap-4'>
                        <Title pos='left' subtitle='Portfolio' title='Completed Installations' />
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

                    <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
                        {filtered.map((p, i) => (
                            <motion.div
                                key={`${active}-${p.id}`}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
                                className='group relative rounded-2xl overflow-hidden cursor-pointer hover:drop-shadow-xl transition-all duration-300'>
                                <div className={`w-full h-64 ${p.bg} transition-transform duration-500 group-hover:scale-105`} />
                                <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition__effect' />
                                <div className='absolute inset-0 flex flex-col justify-end p-5'>
                                    <span className='text-xs font-medium text-emerald-300 mb-1 uppercase tracking-wide'>{p.category}</span>
                                    <h3 className='font-serif text-xl text-white mb-1'>{p.name}</h3>
                                    <div className='flex items-center gap-3 text-gray-300 text-xs'>
                                        <span className='flex items-center gap-1'>
                                            <IconDefault type='address' css='text-emerald-400' />
                                            {p.location}
                                        </span>
                                        <span className='flex items-center gap-1'>
                                            <IconDefault type='solar' css='text-emerald-400' />
                                            {p.capacity}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className='text-center py-20 text-gray-400 font-light'>
                            No projects in this category yet.
                        </div>
                    )}
                </div>
            </section>

            <CTABannerSection />
        </>
    )
}
