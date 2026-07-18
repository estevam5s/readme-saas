import Hero from '@/components/landing/Hero';
import LogoCloud from '@/components/landing/LogoCloud';
import Problem from '@/components/landing/Problem';
import Solution from '@/components/landing/Solution';
import Demo from '@/components/landing/Demo';
import Features from '@/components/landing/Features';
import HowItWorks from '@/components/landing/HowItWorks';
import UseCases from '@/components/landing/UseCases';
import Comparison from '@/components/landing/Comparison';
import Integrations from '@/components/landing/Integrations';
import Metrics from '@/components/landing/Metrics';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import CTA from '@/components/landing/CTA';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <LogoCloud />
      <Problem />
      <Solution />
      <Demo />
      <Features />
      <HowItWorks />
      <UseCases />
      <Comparison />
      <Integrations />
      <Metrics />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
