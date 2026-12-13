import { useEffect } from 'react';
import { Hero } from '../components/landing/Hero';
import { SocialProof } from '../components/landing/SocialProof';
import { Features } from '../components/landing/Features';
import { HowItWorks } from '../components/landing/HowItWorks';
import { Testimonials } from '../components/landing/Testimonials';
import { Pricing } from '../components/landing/Pricing';
import { FAQ } from '../components/landing/FAQ';
import { CtaBanner } from '../components/landing/CtaBanner';

export default function Landing() {
  useEffect(() => { document.title = 'Tabulo — Get paid like it’s your job'; }, []);
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CtaBanner />
    </>
  );
}
