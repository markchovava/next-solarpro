"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { AppInfoData } from '../../_data/sample/AppInfoData'
import IconDefault from '../icons/IconDefault'

gsap.registerPlugin(ScrollTrigger)

export default function CTABannerSection() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.cta-content > *', {
                y: 30,
                opacity: 0,
                duration: 0.7,
                stagger: 0.15,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    once: true,
                },
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className='w-full py-24 bg-green-950'>
            <div className='container__primary'>
                <div className='cta-content flex flex-col items-center text-center gap-6'>
                    <span className='text-xs font-bold uppercase tracking-widest text-emerald-400'>
                        Ready to See Your Sales Machine?
                    </span>
                    <h2 className='text-5xl font-serif text-white max-w-2xl leading-tight'>
                        The solar market will not wait. Are you ahead — or watching competitors win your customers?
                    </h2>
                    <p className='text-gray-400 font-light max-w-lg'>
                        Before you commit a single dollar, request a free demo. See exactly how the system qualifies leads, routes enquiries, and keeps your customer data organised — in real time.
                    </p>

                    <div className='flex flex-wrap items-center justify-center gap-4 mt-2'>
                        <Link
                            href={`https://wa.me/${AppInfoData.phone.replace(/\D/g, '')}?text=DEMO`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 transition__effect text-white font-medium px-7 py-4 rounded-full text-sm'>
                            <IconDefault type='whatsapp' css='text-lg' />
                            WhatsApp "DEMO"
                        </Link>
                        <Link
                            href='/contact'
                            className='flex items-center gap-2 border border-gray-600 hover:border-emerald-500 transition__effect text-gray-300 hover:text-white font-medium px-7 py-4 rounded-full text-sm'>
                            <IconDefault type='email' css='text-base' />
                            Get a Free Quote
                        </Link>
                    </div>

                    <div className='flex flex-wrap items-center justify-center gap-6 mt-4 text-gray-500 text-xs'>
                        {['Demo before you pay', '3–5 day delivery', 'All-inclusive $250', 'Built for Zimbabwe'].map((g, key) => (
                            <span key={key} className='flex items-center gap-1'>
                                <span className='w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block' />
                                {g}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
