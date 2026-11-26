import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { GoogleReviewSection } from './components/GoogleReviewSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { LocationSection } from './components/LocationSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1F2B24]">
      <Header />

      <main>
        <HeroSection />
        <ServicesSection />
        <LocationSection />
        <GoogleReviewSection />
        <InstagramSection />
      </main>

      <Footer />

      {/* Independent fixed floating WhatsApp button visible across all sections */}
      <FloatingWhatsAppButton />
    </div>
  );
}
