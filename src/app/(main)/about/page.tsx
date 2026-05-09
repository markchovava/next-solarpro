'use client'
import { motion } from 'motion/react'
import MainHeader2 from '../_components/headers/MainHeader2'
import PageBanner from '../_components/banners/PageBanner'
import Title from '../_components/titles/Title'
import { AppInfoData } from '../_data/sample/AppInfoData'
import IconDefault from '../_components/icons/IconDefault'
import StatsSection from '../_components/sections/StatsSection'
import CTABannerSection from '../_components/sections/CTABannerSection'

const values = [
    { icon: 'solar', title: 'Reliability', description: 'Every system we install is built to last. We use only certified components backed by manufacturer warranties.' },
    { icon: 'solar-roof', title: 'Transparency', description: 'No hidden costs. No jargon. Just honest quotes and clear timelines before we start any work.' },
    { icon: 'solar-power', title: 'Innovation', description: 'From smart monitoring to lithium battery upgrades, we stay ahead of technology so our clients do too.' },
    { icon: 'star', title: 'Aftercare', description: 'Our relationship does not end at installation. Scheduled maintenance, remote diagnostics, and priority support.' },
]

const team = [
    { name: 'Director of Operations', bg: 'bg-emerald-100' },
    { name: 'Lead Solar Engineer', bg: 'bg-green-200' },
    { name: 'Sales & Consultations', bg: 'bg-emerald-200' },
    { name: 'Installation Team Lead', bg: 'bg-green-300' },
]

export default function AboutPage() {
    return (
        <>
            <MainHeader2 />
            <PageBanner
                title='About Us'
                subtitle='Zimbabwe&apos;s trusted solar energy partner — designing, installing and supporting high-performance solar systems since day one.'
                breadcrumbs={[{ name: 'About Us', href: '/about' }]}
            />

            <section className='w-full py-24'>
                <div className='container__primary grid lg:grid-cols-2 grid-cols-1 gap-14 items-center'>
                    <div>
                        <Title pos='left' subtitle='Our Story' title='Powering Zimbabwe, One Roof at a Time.' />
                        <p className='text-gray-600 font-light text-base leading-relaxed mb-5'>
                            We started with a simple conviction: every Zimbabwean home and business deserves reliable, affordable power — independent of the grid. ZESA load-shedding was not a problem to complain about; it was an opportunity to solve.
                        </p>
                        <p className='text-gray-600 font-light text-base leading-relaxed mb-5'>
                            From our first residential installation to large-scale commercial and industrial systems, we have built our reputation on quality hardware, honest pricing, and engineering that genuinely works under local conditions.
                        </p>
                        <p className='text-gray-600 font-light text-base leading-relaxed'>
                            Today we serve homeowners, farmers, businesses, schools, and hospitals — delivering systems from 1.5KVA starter packs right through to 8KVA+ heavy-duty installations.
                        </p>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div className='h-64 rounded-2xl bg-emerald-100 overflow-hidden' />
                        <div className='h-64 rounded-2xl bg-green-200 overflow-hidden mt-8' />
                        <div className='h-64 rounded-2xl bg-green-300 overflow-hidden -mt-8' />
                        <div className='h-64 rounded-2xl bg-emerald-200 overflow-hidden' />
                    </div>
                </div>
            </section>

            <StatsSection />

            <section className='w-full py-24 bg-gray-50'>
                <div className='container__primary'>
                    <div className='mb-12 text-center'>
                        <Title pos='center' subtitle='Our Values' title='What Drives Everything We Do' />
                    </div>
                    <div className='grid lg:grid-cols-4 grid-cols-2 gap-6'>
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
                                className='bg-white rounded-2xl p-6 flex flex-col gap-4 drop-shadow-sm border border-gray-100 hover:-translate-y-1 transition__effect'>
                                <div className='w-12 h-12 rounded-xl bg-emerald-700 flex items-center justify-center'>
                                    <IconDefault type={v.icon} css='text-xl text-white' />
                                </div>
                                <h4 className='font-serif text-xl text-gray-800'>{v.title}</h4>
                                <p className='text-gray-500 font-light text-sm leading-relaxed'>{v.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className='w-full py-24'>
                <div className='container__primary'>
                    <div className='mb-12 text-center'>
                        <Title pos='center' subtitle='Our Team' title='The People Behind Your Power' />
                    </div>
                    <div className='grid lg:grid-cols-4 grid-cols-2 gap-6'>
                        {team.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                                className='flex flex-col gap-3'>
                                <div className={`w-full h-56 rounded-2xl ${t.bg} overflow-hidden`} />
                                <p className='font-medium text-gray-700 text-center text-sm'>{t.name}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABannerSection />
        </>
    )
}
