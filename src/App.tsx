import Navbar from './components/Navbar';
import Hero from './components/Hero';
import {
  About,
  Appointment,
  ClinicGallery,
  Doctors,
  Footer,
  Results,
  Reviews,
  Technology,
  Treatments,
  TrustBar,
  Visit,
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
        <Treatments />
        <Technology />
        <Results />
        <ClinicGallery />
        <Reviews />
        <Visit />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
