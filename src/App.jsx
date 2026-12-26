import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TrustStrip from './components/TrustStrip.jsx';
import Services from './components/Services.jsx';
import SystemFlow from './components/SystemFlow.jsx';
import MobileSection from './components/MobileSection.jsx';
import Testimonial from './components/Testimonial.jsx';
import Hospedagem from './components/Hospedagem.jsx';
import CTA from './components/CTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="site-wrap">
      <Header />
      <Hero />
      <TrustStrip />
      <Services />
      <SystemFlow />
      <MobileSection />
      <Testimonial />
      <Hospedagem />
      <CTA />
      <Footer />
    </div>
  );
}
