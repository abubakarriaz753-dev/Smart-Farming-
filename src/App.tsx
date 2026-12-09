import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { PlatformPreviewSection } from './components/PlatformPreviewSection';
import { ResultsSection } from './components/ResultsSection';
import { WebsiteFooter } from './components/WebsiteFooter';
import { WebsiteHeader } from './components/WebsiteHeader';
import { WebsiteHero } from './components/WebsiteHero';
import { AgriOSProvider } from './context/AgriOSContext';

export default function App() {
  return (
    <AgriOSProvider>
      <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col">
        <WebsiteHeader />
        <main className="flex-1">
          <WebsiteHero />
          <CapabilitiesSection />
          <PlatformPreviewSection />
          <ResultsSection />
          <ContactSection />
        </main>
        <WebsiteFooter />
      </div>
    </AgriOSProvider>
  );
}
