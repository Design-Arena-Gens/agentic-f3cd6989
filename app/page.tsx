import HeroSection from '@/components/HeroSection'
import ProblemSection from '@/components/ProblemSection'
import SolutionSection from '@/components/SolutionSection'
import ProofSection from '@/components/ProofSection'
import PricingSection from '@/components/PricingSection'
import FinalCTASection from '@/components/FinalCTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-vault-darker">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ProofSection />
      <PricingSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}
