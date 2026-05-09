"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'
import IconDefault from '../icons/IconDefault'

interface PageBannerProps {
    title: string
    subtitle?: string
    breadcrumbs?: { name: string; href: string }[]
}

export default function PageBanner({ title, subtitle, breadcrumbs = [] }: PageBannerProps) {
    const bannerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.banner-text > *', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power2.out',
            })
        }, bannerRef)
        return () => ctx.revert()
    }, [])

    return (
        <div
            ref={bannerRef}
            className='w-full bg-linear-to-br from-green-700 to-green-950 py-20 relative overflow-hidden'>
            <div className='absolute inset-0 opacity-10'>
                <div className='absolute top-8 right-16 w-40 h-40 rounded-full bg-emerald-400 blur-3xl' />
                <div className='absolute bottom-4 left-10 w-32 h-32 rounded-full bg-yellow-300 blur-2xl' />
            </div>

            <div className='container__primary relative z-10'>
                <div className='banner-text'>
                    {breadcrumbs.length > 0 && (
                        <nav className='flex items-center gap-1 text-emerald-300 text-sm mb-4'>
                            <Link href='/' className='hover:text-white transition__effect'>Home</Link>
                            {breadcrumbs.map((b, key) => (
                                <span key={key} className='flex items-center gap-1'>
                                    <IconDefault type='right' css='text-xs' />
                                    <Link href={b.href} className='hover:text-white transition__effect'>
                                        {b.name}
                                    </Link>
                                </span>
                            ))}
                        </nav>
                    )}
                    <h1 className='text-5xl font-serif text-white leading-tight'>{title}</h1>
                    {subtitle && (
                        <p className='text-emerald-200 font-light mt-3 max-w-lg'>{subtitle}</p>
                    )}
                </div>
            </div>
        </div>
    )
}
