import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import HowItWorks from '../components/HowItWorks';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Gallery from '../components/Gallery';
import ServiceAreas from '../components/ServiceAreas';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import GuideTeaser from '../components/GuideTeaser';

// Swiper is a heavy, below-the-fold dependency — keep it out of the initial bundle.
const Testimonials = lazy(() => import('../components/Testimonials'));

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <HowItWorks />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Suspense fallback={<div className="section-pad" />}>
        <Testimonials />
      </Suspense>
      <ServiceAreas />
      <GuideTeaser />
      <FAQ />
      <Contact />
      <CTA />
      <Footer />
    </main>
  );
}