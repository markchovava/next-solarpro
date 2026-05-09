"use client"
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AppInfoData } from '../../_data/sample/AppInfoData'

gsap.registerPlugin(ScrollTrigger)

export default function StatsSection() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const counters = document.querySelectorAll('.stat-number')
            counters.forEach((el) => {
                const target = Number.parseFloat(el.getAttribute('data-target') ?? '0')
                gsap.fromTo(
                    el,
                    { innerText: 0 },
                    {
                        innerText: target,
                        duration: 2,
                        ease: 'power1.out',
                        snap: { innerText: 1 },
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                            once: true,
                        },
                        onUpdate() {
                            const val = Math.round(Number((el as HTMLElement).innerText))
                            ;(el as HTMLElement).innerText = `${val}+`
                        },
                    }
                )
            })

            gsap.from('.stat-item', {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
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
        <section ref={sectionRef} className='w-full bg-emerald-700 py-16'>
            <div className='container__primary grid lg:grid-cols-4 grid-cols-2 gap-8'>
                {AppInfoData.achievements.map((a, key) => (
                    <div key={key} className='stat-item flex flex-col items-center justify-center text-center'>
                        <h3
                            className='stat-number text-5xl font-bold text-white mb-1'
                            data-target={Number.parseInt(a.title)}>
                            {a.title}
                        </h3>
                        <p className='text-emerald-100 font-light text-sm'>{a.subtitle}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
