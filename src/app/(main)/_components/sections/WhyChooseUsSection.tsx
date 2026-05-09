'use client'
import { motion } from 'motion/react'
import IconDefault from '../icons/IconDefault'
import Title from '../titles/Title'

const reasons = [
    {
        icon: 'solar',
        label: 'ATTRACT',
        title: 'Pull In Serious Buyers',
        description: 'A professionally designed online presence that builds instant credibility and brings qualified solar buyers directly to your door — not window shoppers.',
        bg: 'bg-emerald-50',
        accent: 'bg-emerald-700',
    },
    {
        icon: 'solar-power',
        label: 'QUALIFY',
        title: 'Filter Out Tyre-Kickers',
        description: 'Our smart lead qualification form asks visitors key questions — electricity bill, property type, location — so only serious, ready-to-buy customers reach your team.',
        bg: 'bg-green-950',
        accent: 'bg-yellow-400',
        dark: true,
    },
    {
        icon: 'solar-roof',
        label: 'CLOSE',
        title: 'Route Hot Leads Instantly',
        description: 'Qualified leads are automatically routed to your WhatsApp and email, while all customer data syncs to Google Sheets — zero manual sorting, zero missed deals.',
        bg: 'bg-emerald-50',
        accent: 'bg-emerald-700',
    },
]

export default function WhyChooseUsSection() {
    return (
        <section className='w-full py-24 bg-white'>
            <div className='container__primary'>
                <div className='mb-12 flex flex-col items-center'>
                    <Title pos='center' subtitle='Why Choose Us' title='Your Automated Solar Sales System' />
                    <p className='text-gray-500 font-light text-center max-w-xl mt-2'>
                        We build high-converting solar websites that qualify leads, route serious buyers, and keep customer data organised — all automatically.
                    </p>
                </div>

                <div className='grid lg:grid-cols-3 grid-cols-1 gap-6'>
                    {reasons.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, delay: i * 0.15, ease: 'easeOut' }}
                            className={`${r.bg} rounded-2xl p-8 flex flex-col gap-5 transition__effect hover:-translate-y-1 hover:drop-shadow-xl`}>
                            <div className={`w-14 h-14 rounded-xl ${r.accent} flex items-center justify-center`}>
                                <IconDefault type={r.icon} css={`text-2xl ${r.dark ? 'text-green-950' : 'text-white'}`} />
                            </div>
                            <div>
                                <span className={`text-xs font-bold uppercase tracking-widest ${r.dark ? 'text-yellow-400' : 'text-emerald-600'}`}>
                                    {r.label}
                                </span>
                                <h3 className={`text-2xl font-serif mt-1 mb-3 ${r.dark ? 'text-white' : 'text-gray-800'}`}>
                                    {r.title}
                                </h3>
                                <p className={`font-light text-sm leading-relaxed ${r.dark ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {r.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
