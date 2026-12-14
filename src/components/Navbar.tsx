import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand" aria-label="Laturiya Dental Care — home">
          <img src="/images/logo.png" alt="Laturiya Dental Care logo" className="nav-logo" />
          <span className="nav-brand-text">
            <strong>Laturiya</strong>
            <small>Dental Care · Latur</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#doctors">Doctors</a>
          <a href="#treatments">Treatments</a>
          <a href="#results">Results</a>
          <a href="#visit">Visit Us</a>
        </nav>

        <div className="nav-actions">
          <a className="nav-call" href="tel:+917350048499" aria-label="Call Laturiya Dental Care">
            <span aria-hidden="true">☎</span>
            <span className="nav-call-number">+91 73500 48499</span>
          </a>
          <a className="btn btn-primary btn-nav" href="#appointment">
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
