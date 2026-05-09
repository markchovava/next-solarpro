"use client"
import Link from 'next/link'
import { AppInfoData } from '../../_data/sample/AppInfoData'
import { NavData } from '../../_data/sample/NavData'
import IconDefault from '../icons/IconDefault'
import Logo from '../logos/Logo'

export default function Footer() {
    return (
        <footer className='w-full bg-green-950 text-white'>
            <div className='container__primary py-16 grid lg:grid-cols-4 grid-cols-2 gap-10'>

                <div className='lg:col-span-1 col-span-2'>
                    <Logo />
                    <p className='text-gray-400 font-light text-sm mt-4 mb-6 leading-relaxed'>
                        Zimbabwe&apos;s trusted solar energy provider. We design, install and maintain high-performance solar systems for homes and businesses.
                    </p>
                    <div className='flex items-center gap-3'>
                        {AppInfoData.socialinks.map((i, key) => (
                            <Link
                                key={key}
                                href={i.url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='h-9 w-9 rounded-full bg-green-800 hover:bg-emerald-700 transition__effect flex items-center justify-center'>
                                <IconDefault type={i.type} css='text-sm text-white' />
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className='font-bold text-sm uppercase tracking-widest text-emerald-400 mb-4'>Quick Links</h4>
                    <ul className='space-y-2'>
                        {NavData.map((i, key) => (
                            <li key={key}>
                                <Link
                                    href={i.href}
                                    className='text-gray-400 hover:text-white text-sm transition__effect flex items-center gap-1'>
                                    <IconDefault type='right' css='text-xs text-emerald-500' />
                                    {i.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className='font-bold text-sm uppercase tracking-widest text-emerald-400 mb-4'>Our Services</h4>
                    <ul className='space-y-2'>
                        {['Residential Solar', 'Commercial & Industrial', 'Off-Grid Hybrid', 'Battery Upgrades', 'Solar Borehole', 'Maintenance & O&M'].map((s, key) => (
                            <li key={key}>
                                <Link
                                    href='/service'
                                    className='text-gray-400 hover:text-white text-sm transition__effect flex items-center gap-1'>
                                    <IconDefault type='right' css='text-xs text-emerald-500' />
                                    {s}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className='font-bold text-sm uppercase tracking-widest text-emerald-400 mb-4'>Contact Us</h4>
                    <ul className='space-y-3'>
                        <li className='flex items-start gap-2 text-gray-400 text-sm'>
                            <IconDefault type='phone' css='text-emerald-500 mt-0.5 shrink-0' />
                            <span>{AppInfoData.phone}</span>
                        </li>
                        <li className='flex items-start gap-2 text-gray-400 text-sm'>
                            <IconDefault type='email' css='text-emerald-500 mt-0.5 shrink-0' />
                            <span>{AppInfoData.email}</span>
                        </li>
                        <li className='flex items-start gap-2 text-gray-400 text-sm'>
                            <IconDefault type='address' css='text-emerald-500 mt-0.5 shrink-0' />
                            <span>{AppInfoData.address}</span>
                        </li>
                    </ul>

                    <Link
                        href={`https://wa.me/${AppInfoData.phone.replace(/\D/g, '')}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='mt-6 inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 transition__effect text-white text-sm px-4 py-2.5 rounded-full'>
                        <IconDefault type='whatsapp' css='text-base' />
                        WhatsApp Us
                    </Link>
                </div>
            </div>

            <div className='border-t border-green-800'>
                <div className='container__primary py-4 flex lg:flex-row flex-col items-center justify-between gap-2'>
                    <p className='text-gray-500 text-xs'>
                        &copy; {new Date().getFullYear()} {AppInfoData.name}. All rights reserved.
                    </p>
                    <p className='text-gray-600 text-xs'>
                        Built by <span className='text-emerald-500'>FL Designers</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
