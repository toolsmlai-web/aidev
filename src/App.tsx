import { LanguageProvider } from '@/hooks/useLanguage'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import SocialProof from './components/SocialProof'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import DemoPreview from './components/DemoPreview'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
        <Navigation />
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Features />
        <DemoPreview />
        <Integrations />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTASection />
        <Footer />
      </div>
    </LanguageProvider>
  )
}
