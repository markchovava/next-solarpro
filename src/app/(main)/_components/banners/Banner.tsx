"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'
import Button from '../buttons/Button'
import { AppInfoData } from '../../_data/sample/AppInfoData'
import IconDefault from '../icons/IconDefault'

export default function Banner() {
    const bannerRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.3 })
            tl.from('.hero-tag', { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' })
              .from('.hero-heading', { y: 40, opacity: 0, duration: 0.7, ease: 'power2.out' }, '-=0.2')
              .from('.hero-subtext', { y: 30, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
              .from('.hero-actions', { y: 25, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')
              .from('.hero-trust', { opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.1')
        }, bannerRef)
        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={bannerRef}
            className='h-full relative w-full bg-green-950 text-white'>
            <div className='absolute inset-0 overflow-hidden'>
                <div className='absolute top-0 right-0 w-[55%] h-full bg-emerald-800 opacity-40 skew-x-6 translate-x-10' />
                <div className='absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-emerald-600 blur-3xl opacity-20' />
                <div className='absolute top-10 right-20 w-48 h-48 rounded-full bg-yellow-400 blur-3xl opacity-10' />
            </div>

            <div className='top-0 left-0 w-full h-full absolute z-10'>
                <div className='container__primary h-full flex flex-col items-start justify-center'>
                    <div className='relative lg:w-[55%] w-[90%] h-full flex flex-col items-start justify-center pt-20'>

                        <span className='hero-tag inline-flex items-center gap-2 bg-emerald-700/60 backdrop-blur-sm border border-emerald-600 text-emerald-200 text-xs font-medium px-4 py-1.5 rounded-full mb-5'>
                            <IconDefault type='solar' css='text-sm' />
                            Zimbabwe&apos;s Solar Sales Specialist
                        </span>

                        <h1 className='hero-heading text-5xl lg:text-6xl font-serif leading-[1.1] text-white mb-5'>
                            Turn Your Solar Business Into a <span className='text-yellow-300'>24/7 Sales Machine</span>
                        </h1>

                        <p className='hero-subtext text-lg font-light text-gray-300 mb-8 leading-relaxed'>
                            Stop chasing unqualified leads. Start closing serious buyers. We build lead-generating solar websites that qualify, route, and convert — while you sleep.
                        </p>

                        <div className='hero-actions flex flex-wrap items-center gap-4'>
                            <Link href='/contact'>
                                <Button name='Get a Free Quote' css='text-base py-3.5 px-8' />
                            </Link>
                            <Link
                                href={`https://wa.me/${AppInfoData.phone.replace(/\D/g, '')}?text=DEMO`}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='flex items-center gap-2 border border-emerald-500 text-white hover:bg-emerald-800/40 transition__effect px-6 py-3.5 rounded-full text-base font-normal'>
                                <IconDefault type='whatsapp' css='text-lg text-emerald-400' />
                                WhatsApp Demo
                            </Link>
                        </div>

                        <div className='hero-trust flex flex-wrap items-center gap-5 mt-8 text-gray-400 text-xs'>
                            {['Live in 3–5 Days', 'All-Inclusive $250', 'Demo Before You Pay'].map((t, key) => (
                                <span key={key} className='flex items-center gap-1.5'>
                                    <span className='w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block' />
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
