import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import MarqueeSection from '@/components/sections/MarqueeSection'
import AboutSection from '@/components/sections/AboutSection'
// import FeaturedWorkSection from '@/components/sections/FeaturedWorkSection'
import { Feature73 } from "@/components/ui/feature-73";
import ServicesSection from '@/components/sections/ServicesSection'
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import TeamSection from '@/components/sections/TeamSection'
import CtaSection from '@/components/sections/CtaSection'

export const metadata: Metadata = {
  title: 'Lumora — Websites that make small brands shine',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      {/* <FeaturedWorkSection /> */}
      <Feature73 />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <TeamSection />
      <CtaSection />
    </>
  )
}
