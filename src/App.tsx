import Header from './components/Header';
import MobileBottomBar from './components/MobileBottomBar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import QuoteCalculator from './components/QuoteCalculator';
import WhyChooseUs from './components/WhyChooseUs';
import Packages from './components/Packages';
import HowItWorks from './components/HowItWorks';
import Installations from './components/Installations';
import Reviews from './components/Reviews';
import Areas from './components/Areas';
import Finance from './components/Finance';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-orange-200 selection:text-orange-900">
      <Header />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <TrustBar />
        <QuoteCalculator />
        <WhyChooseUs />
        <Packages />
        <HowItWorks />
        <Installations />
        <Reviews />
        <Areas />
        <Finance />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
