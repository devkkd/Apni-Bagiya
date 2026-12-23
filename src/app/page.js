import Hero from './components/Hero';
import TrustMarquee from './components/TrustMarquee';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import VermicompostSection from './components/VermicompostSection';
import ApplicationsSection from './components/ApplicationsSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhyUsSection from './components/WhyUsSection';
import UsageGuideSection from './components/UsageGuideSection';
import TestimonialsSection from './components/TestimonialsSection';
import GardenGallerySection from './components/GardenGallerySection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustMarquee />
      <AboutSection />
      <ProductsSection />
      <VermicompostSection />
      <ApplicationsSection />
      <HowItWorksSection />
      <WhyUsSection />
      <UsageGuideSection />
      <TestimonialsSection />
      <GardenGallerySection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
