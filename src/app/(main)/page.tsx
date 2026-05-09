import Link from 'next/link'
import ButtonMore from './_components/buttons/ButtonMore'
import MainHeader from './_components/headers/MainHeader'
import AboutSection from './_components/sections/AboutSection'
import ServiceCarouselSection from './_components/sections/ServiceCarouselSection'
import CarouselPackage from './_components/carousels/CarouselPackage'
import { PackageData } from './_data/sample/PackageData'
import Title from './_components/titles/Title'
import WhyChooseUsSection from './_components/sections/WhyChooseUsSection'
import StatsSection from './_components/sections/StatsSection'
import HowItWorksSection from './_components/sections/HowItWorksSection'
import CTABannerSection from './_components/sections/CTABannerSection'

export default function page() {
    return (
        <>
            <MainHeader />
            <AboutSection />
            <StatsSection />
            <WhyChooseUsSection />
            <ServiceCarouselSection />

            <section className='w-full py-24'>
                <div className='container__primary flex lg:flex-row flex-col lg:items-center items-start justify-between gap-2 mb-6'>
                    <Title subtitle='Our Packages' title='What we Offer as Packages' />
                    <Link href='/product'>
                        <ButtonMore name='View All' />
                    </Link>
                </div>
                <div className='container__primary'>
                    <CarouselPackage data={PackageData} />
                </div>
            </section>

            <HowItWorksSection />
            <CTABannerSection />
        </>
    )
}
