import Navbar from './components/Navbar';
import Hero from './components/Hero';
import {
  About,
  Appointment,
  ClinicGallery,
  Doctors,
  Faq,
  Footer,
  Results,
  Reviews,
  Technology,
  Treatments,
  TrustBar,
  Visit,
  WhyChooseUs,
} from './components/Sections';

export default function App() {
  return (
    <div id="top" className="site-root">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Doctors />
        <WhyChooseUs />
        <Treatments />
        <Technology />
        <Results />
        <ClinicGallery />
        <Reviews />
        <Faq />
        <Visit />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
