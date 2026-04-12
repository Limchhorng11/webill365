import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ValueProposition from './components/ValueProposition/ValueProposition';
import IndustriesShowcase from './components/IndustriesShowcase/IndustriesShowcase';
import AccessAnywhere from './components/AccessAnywhere/AccessAnywhere';
import Industries from './components/Industries/Industries';
import Pricing from './components/Pricing/Pricing';
import TestimonialSlider from './components/ui/testimonial-slider';
import CTABanner from './components/CTABanner/CTABanner';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ValueProposition />
        <IndustriesShowcase />
        <AccessAnywhere />
        <Industries />
        <Pricing />
        <TestimonialSlider />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
