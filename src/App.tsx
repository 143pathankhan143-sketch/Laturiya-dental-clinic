import Navbar from './components/Navbar';
import HeroSequence from './components/HeroSequence';
import {
  About,
  Appointment,
  ClinicGallery,
  Doctors,
  Footer,
  Results,
  Reviews,
  Statement,
  Technology,
  Treatments,
  TrustBar,
  Visit,
  WhatsAppFloat,
} from './components/Sections';

export default function App() {
  return (
    <div id="top" className="site-root">
      <Navbar />
      <main>
        <HeroSequence />
        <TrustBar />
        <Statement />
        <About />
        <Doctors />
        <Treatments />
        <Technology />
        <Results />
        <ClinicGallery />
        <Reviews />
        <Visit />
        <Appointment />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
