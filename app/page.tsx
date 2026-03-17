import Navbar        from '@/components/Navbar'
import Hero          from '@/components/Hero'
import Framework     from '@/components/Framework'
import SlidesSection from '@/components/SlidesSection'
import DesignSystem  from '@/components/DesignSystem'
import CaptionSection from '@/components/CaptionSection'
import NextSteps     from '@/components/NextSteps'
import Footer        from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Framework />
        <SlidesSection />
        <DesignSystem />
        <CaptionSection />
        <NextSteps />
      </main>
      <Footer />
    </>
  )
}
