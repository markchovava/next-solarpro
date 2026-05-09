"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Title from '../titles/Title'

gsap.registerPlugin(ScrollTrigger)

const steps = [
    {
        day: 'Day 1',
        title: 'Payment & Onboarding',
        description: 'Payment confirmed. We schedule your onboarding call to gather your branding, product catalogue, and company details.',
        accent: 'bg-emerald-700',
    },
    {
        day: 'Days 2–3',
        title: 'Build & Integrate',
        description: 'Website build, lead qualification form, Google Sheets integration, and WhatsApp/email lead routing — all set up and tested.',
        accent: 'bg-green-800',
    },
    {
        day: 'Day 4',
        title: 'Design & Review',
        description: 'Flyer design, QR code generation, and a full client review session. We revise until you are 100% satisfied.',
        accent: 'bg-emerald-700',
    },
    {
        day: 'Day 5',
        title: 'You Go Live',
        description: 'Your sales machine launches. Qualified leads start flowing directly to your team from day one.',
        accent: 'bg-yellow-400',
        dark: false,
        highlight: true,
    },
]

export default function HowItWorksSection() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.step-item', {
                x: -40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                    once: true,
                },
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className='w-full py-24 bg-gray-50'>
            <div className='container__primary'>
                <div className='mb-12'>
                    <Title pos='center' subtitle='Our Process' title='Live in 3–5 Days. Guaranteed.' />
                    <p className='text-gray-500 font-light text-center max-w-xl mx-auto mt-2'>
                        From payment to a live, fully operational sales machine in under a week. Here is exactly how we do it.
                    </p>
                </div>

                <div className='relative'>
                    <div className='hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-emerald-200 -translate-x-1/2' />

                    <div className='flex flex-col gap-10'>
                        {steps.map((s, key) => (
                            <div
                                key={key}
                                className={`step-item flex lg:flex-row flex-col items-center gap-6 ${key % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                                <div className={`flex-1 ${key % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                                    {key % 2 === 0 ? (
                                        <StepCard step={s} />
                                    ) : (
                                        <div className='lg:block hidden' />
                                    )}
                                    {key % 2 !== 0 && <StepCard step={s} />}
                                </div>

                                <div className='relative z-10 shrink-0'>
                                    <div className={`w-14 h-14 rounded-full ${s.accent} flex items-center justify-center text-white font-bold text-sm shadow-lg ${s.highlight ? 'text-green-950' : ''}`}>
                                        {key + 1}
                                    </div>
                                </div>

                                <div className='flex-1'>
                                    {key % 2 === 0 && <StepCard step={s} className='lg:hidden' />}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

interface StepCardProps {
    step: typeof steps[0]
    className?: string
}

function StepCard({ step, className = '' }: StepCardProps) {
    return (
        <div className={`bg-white rounded-xl p-6 drop-shadow-sm border border-gray-100 ${className}`}>
            <span className={`text-xs font-bold uppercase tracking-widest ${step.highlight ? 'text-yellow-500' : 'text-emerald-600'}`}>
                {step.day}
            </span>
            <h4 className='text-xl font-serif text-gray-800 mt-1 mb-2'>{step.title}</h4>
            <p className='text-gray-500 font-light text-sm leading-relaxed'>{step.description}</p>
        </div>
    )
}
