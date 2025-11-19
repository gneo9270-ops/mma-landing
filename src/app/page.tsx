import Hero from '@/components/Hero/Hero';
import Features from '@/components/Features/Features';
import Schedule from '@/components/Schedule/Schedule';
import Pricing from '@/components/Pricing/Pricing';
import FAQ from '@/components/FAQ/FAQ';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Schedule />
      <Pricing />
      <FAQ />
    </main>
  );
}
