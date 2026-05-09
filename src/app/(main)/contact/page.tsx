"use client"
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MainHeader2 from '../_components/headers/MainHeader2'
import PageBanner from '../_components/banners/PageBanner'
import Title from '../_components/titles/Title'
import { AppInfoData } from '../_data/sample/AppInfoData'
import IconDefault from '../_components/icons/IconDefault'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

type Step = 1 | 2 | 3 | 4

interface FormData {
    propertyType: string
    monthlyBill: string
    location: string
    priority: string
    name: string
    phone: string
    email: string
    message: string
}

const propertyTypes = ['Home / Residential', 'Business / Office', 'Farm / Agriculture', 'School / Hospital', 'Industrial / Factory']
const billRanges = ['Under $20 / month', '$20–$50 / month', '$50–$100 / month', '$100–$200 / month', 'Over $200 / month']
const priorities = ['Reduce electricity bill', 'Backup power during load-shedding', 'Full off-grid independence', 'Power a borehole or pump', 'Large-scale commercial generation']

export default function ContactPage() {
    const [step, setStep] = useState<Step>(1)
    const [submitted, setSubmitted] = useState(false)
    const [form, setForm] = useState<FormData>({
        propertyType: '', monthlyBill: '', location: '', priority: '',
        name: '', phone: '', email: '', message: '',
    })
    const formRef = useRef<HTMLDivElement>(null)
    const infoRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-info-item', {
                x: -30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
                scrollTrigger: { trigger: infoRef.current, start: 'top 85%', once: true },
            })
        })
        return () => ctx.revert()
    }, [])

    useEffect(() => {
        if (formRef.current) {
            gsap.fromTo(formRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' })
        }
    }, [step])

    const set = (key: keyof FormData, val: string) => setForm(f => ({ ...f, [key]: val }))

    const canNext: Record<Step, boolean> = {
        1: !!form.propertyType,
        2: !!form.monthlyBill && !!form.location,
        3: !!form.priority,
        4: !!form.name && !!form.phone,
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
    }

    const progressWidth = `${((step - 1) / 3) * 100}%`

    return (
        <>
            <MainHeader2 />
            <PageBanner
                title='Contact Us'
                subtitle='Tell us about your energy needs and we will connect you with the right solar solution — fast.'
                breadcrumbs={[{ name: 'Contact Us', href: '/contact' }]}
            />

            <section className='w-full py-24'>
                <div className='container__primary grid lg:grid-cols-3 grid-cols-1 gap-10'>

                    <div ref={infoRef} className='lg:col-span-1 flex flex-col gap-8'>
                        <div>
                            <Title pos='left' subtitle='Get In Touch' title='Talk to a Solar Expert' />
                            <p className='text-gray-500 font-light text-sm leading-relaxed'>
                                Fill in the smart qualifier form and we will match you with the right package — or reach us directly via WhatsApp for an immediate response.
                            </p>
                        </div>

                        <div className='flex flex-col gap-4'>
                            {[
                                { icon: 'phone', label: 'Phone / WhatsApp', value: AppInfoData.phone, href: `https://wa.me/${AppInfoData.phone.replace(/\D/g, '')}` },
                                { icon: 'email', label: 'Email', value: AppInfoData.email, href: `mailto:${AppInfoData.email}` },
                                { icon: 'address', label: 'Address', value: AppInfoData.address, href: '#' },
                            ].map((item, key) => (
                                <div key={key} className='contact-info-item flex items-start gap-3'>
                                    <div className='w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center shrink-0'>
                                        <IconDefault type={item.icon} css='text-white text-base' />
                                    </div>
                                    <div>
                                        <p className='text-xs text-gray-400 mb-0.5'>{item.label}</p>
                                        <Link href={item.href} className='text-gray-800 font-medium text-sm hover:text-emerald-700 transition__effect'>
                                            {item.value}
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link
                            href={`https://wa.me/${AppInfoData.phone.replace(/\D/g, '')}?text=DEMO`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 transition__effect text-white font-medium px-6 py-4 rounded-xl text-sm'>
                            <IconDefault type='whatsapp' css='text-lg' />
                            WhatsApp Us Now
                        </Link>

                        <div className='bg-emerald-50 rounded-xl p-5 border border-emerald-100'>
                            <p className='text-emerald-800 font-medium text-sm mb-2'>Our Guarantees</p>
                            {['Demo before you pay', '3–5 day delivery', 'All-inclusive pricing', 'Built for Zimbabwe'].map((g, key) => (
                                <div key={key} className='flex items-center gap-2 text-sm text-gray-600 mb-1.5'>
                                    <span className='w-4 h-4 rounded-full bg-emerald-700 flex items-center justify-center shrink-0'>
                                        <svg width='8' height='8' viewBox='0 0 12 10' fill='none'>
                                            <path d='M1 5l3.5 3.5L11 1' stroke='white' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
                                        </svg>
                                    </span>
                                    {g}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='lg:col-span-2'>
                        {submitted ? (
                            <SuccessPanel name={form.name} phone={AppInfoData.phone.replace(/\D/g, '')} />
                        ) : (
                            <div className='bg-white rounded-2xl drop-shadow-sm border border-gray-100 overflow-hidden'>
                                <div className='px-8 pt-8 pb-4'>
                                    <div className='flex items-center justify-between mb-2'>
                                        <p className='text-xs font-medium text-gray-400 uppercase tracking-wide'>Step {step} of 4</p>
                                        <p className='text-xs text-emerald-600 font-medium'>Lead Qualifier</p>
                                    </div>
                                    <div className='w-full h-1.5 bg-gray-100 rounded-full overflow-hidden'>
                                        <div
                                            className='h-full bg-emerald-600 rounded-full transition-all duration-500 ease-in-out'
                                            style={{ width: progressWidth }}
                                        />
                                    </div>
                                </div>

                                <div ref={formRef} className='px-8 pb-8'>
                                    <form onSubmit={handleSubmit}>
                                        {step === 1 && (
                                            <StepPanel title='What type of property do you have?' subtitle='This helps us recommend the right system size and configuration.'>
                                                <div className='grid grid-cols-1 gap-3'>
                                                    {propertyTypes.map((t, key) => (
                                                        <OptionButton key={key} label={t} selected={form.propertyType === t} onClick={() => set('propertyType', t)} />
                                                    ))}
                                                </div>
                                            </StepPanel>
                                        )}

                                        {step === 2 && (
                                            <StepPanel title='What is your average monthly electricity bill?' subtitle='This tells us how much power you use and which battery / panel combo fits best.'>
                                                <div className='grid grid-cols-1 gap-3 mb-6'>
                                                    {billRanges.map((b, key) => (
                                                        <OptionButton key={key} label={b} selected={form.monthlyBill === b} onClick={() => set('monthlyBill', b)} />
                                                    ))}
                                                </div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>Your Location / City</label>
                                                <input
                                                    type='text'
                                                    placeholder='e.g. Harare, Bulawayo, Gweru...'
                                                    value={form.location}
                                                    onChange={e => set('location', e.target.value)}
                                                    className='w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-500 transition__effect'
                                                />
                                            </StepPanel>
                                        )}

                                        {step === 3 && (
                                            <StepPanel title='What is your main energy goal?' subtitle='We will tailor our recommendation around what matters most to you.'>
                                                <div className='grid grid-cols-1 gap-3'>
                                                    {priorities.map((p, key) => (
                                                        <OptionButton key={key} label={p} selected={form.priority === p} onClick={() => set('priority', p)} />
                                                    ))}
                                                </div>
                                            </StepPanel>
                                        )}

                                        {step === 4 && (
                                            <StepPanel title='Almost there — how do we reach you?' subtitle='We will send a personalised quote directly to you, no spam ever.'>
                                                <div className='flex flex-col gap-4'>
                                                    <div className='grid grid-cols-2 gap-4'>
                                                        <div>
                                                            <label className='block text-sm font-medium text-gray-700 mb-1'>Full Name *</label>
                                                            <input
                                                                required
                                                                type='text'
                                                                placeholder='Your name'
                                                                value={form.name}
                                                                onChange={e => set('name', e.target.value)}
                                                                className='w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-500 transition__effect'
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className='block text-sm font-medium text-gray-700 mb-1'>Phone / WhatsApp *</label>
                                                            <input
                                                                required
                                                                type='tel'
                                                                placeholder='+263 7xx xxx xxx'
                                                                value={form.phone}
                                                                onChange={e => set('phone', e.target.value)}
                                                                className='w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-500 transition__effect'
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className='block text-sm font-medium text-gray-700 mb-1'>Email Address</label>
                                                        <input
                                                            type='email'
                                                            placeholder='Optional — for written quote'
                                                            value={form.email}
                                                            onChange={e => set('email', e.target.value)}
                                                            className='w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-500 transition__effect'
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className='block text-sm font-medium text-gray-700 mb-1'>Any extra details?</label>
                                                        <textarea
                                                            rows={3}
                                                            placeholder='e.g. I have a borehole pump, or I need a system for a specific appliance...'
                                                            value={form.message}
                                                            onChange={e => set('message', e.target.value)}
                                                            className='w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-emerald-500 transition__effect resize-none'
                                                        />
                                                    </div>
                                                </div>
                                            </StepPanel>
                                        )}

                                        <div className='flex items-center justify-between mt-8'>
                                            {step > 1 ? (
                                                <button
                                                    type='button'
                                                    onClick={() => setStep((s) => (s - 1) as Step)}
                                                    className='flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition__effect cursor-pointer'>
                                                    <IconDefault type='left' css='text-xs' />
                                                    Back
                                                </button>
                                            ) : <span />}

                                            {step < 4 ? (
                                                <button
                                                    type='button'
                                                    disabled={!canNext[step]}
                                                    onClick={() => setStep((s) => (s + 1) as Step)}
                                                    className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition__effect cursor-pointer ${canNext[step] ? 'bg-emerald-700 text-white hover:bg-emerald-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                                                    Continue
                                                    <IconDefault type='right' css='text-xs' />
                                                </button>
                                            ) : (
                                                <button
                                                    type='submit'
                                                    disabled={!canNext[4]}
                                                    className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition__effect cursor-pointer ${canNext[4] ? 'bg-emerald-700 text-white hover:bg-emerald-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                                                    Send My Quote Request
                                                    <IconDefault type='upright' css='text-base' />
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    )
}

function StepPanel({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
    return (
        <div>
            <h3 className='font-serif text-2xl text-gray-800 mt-2 mb-1'>{title}</h3>
            <p className='text-gray-400 font-light text-sm mb-6'>{subtitle}</p>
            {children}
        </div>
    )
}

function OptionButton({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
    return (
        <button
            type='button'
            onClick={onClick}
            className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${selected ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-gray-200 text-gray-700 hover:border-emerald-300 hover:bg-emerald-50/50'}`}>
            <span className={`inline-block w-4 h-4 rounded-full border-2 mr-3 align-middle transition__effect ${selected ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'}`} />
            {label}
        </button>
    )
}

function SuccessPanel({ name, phone }: { name: string; phone: string }) {
    return (
        <div className='bg-white rounded-2xl drop-shadow-sm border border-gray-100 p-10 flex flex-col items-center text-center gap-5'>
            <div className='w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center'>
                <svg width='28' height='28' viewBox='0 0 24 20' fill='none'>
                    <path d='M2 10l7 7L22 2' stroke='#047857' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' />
                </svg>
            </div>
            <h3 className='font-serif text-3xl text-gray-800'>Thank you, {name}!</h3>
            <p className='text-gray-500 font-light max-w-sm'>
                Your quote request has been received. Our team will contact you on WhatsApp within 24 hours with a personalised solar recommendation.
            </p>
            <Link
                href={`https://wa.me/${phone}?text=Hi, I just submitted a quote request on your website.`}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 transition__effect text-white px-6 py-3.5 rounded-full text-sm font-medium'>
                <IconDefault type='whatsapp' css='text-lg' />
                Continue on WhatsApp
            </Link>
        </div>
    )
}
