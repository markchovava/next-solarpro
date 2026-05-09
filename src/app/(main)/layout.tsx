import BackToTopButton from './_components/buttons/BackToTopButton'
import Footer from './_components/footers/Footer'

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <main className='flex-1'>
                {children}
            </main>
            <Footer />
            <BackToTopButton />
        </>
    )
}
