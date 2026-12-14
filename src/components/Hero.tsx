import { useRotatingWord } from '../hooks/useRotatingWord';

/**
 * Full-screen photo hero: a single AI-generated premium tooth photograph
 * fitted as the background (tooth on the right, clean dark space on the
 * left for the headline). The last word of the H1 rotates with a
 * typewriter effect (types, pauses, erases, types the next word).
 */
const ROTATING_WORDS = ['Reality.', 'Confidence.', 'Radiance.', 'Health.'];

export default function Hero() {
  const rotatingWord = useRotatingWord(ROTATING_WORDS);

  return (
    <section className="hero" aria-label="Laturiya Dental Care — your dream smile is reality">
      <img
        className="hero-bg"
        src="/images/hero-tooth.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
      />
      <div className="hero-gradient" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-eyebrow">Laturiya Dental Care · Latur</p>
        <h1>
          Your Dream Smile is
          <span className="hero-rotating-line">
            <span className="hero-rotating-word" aria-live="off">
              {rotatingWord || ' '}
            </span>
            <span className="hero-caret" aria-hidden="true" />
          </span>
        </h1>
        <p className="hero-subtitle">
          20 years of trusted dental &amp; maxillofacial care — implants, jaw
          surgery, smile designing and micro endodontics, rated 4.9★ by 788
          patients in Latur.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#appointment">
            Book Appointment
          </a>
          <a className="btn btn-ghost-light" href="tel:+917350048499">
            Call +91 73500 48499
          </a>
        </div>
      </div>

      <a className="hero-scroll-hint" href="#about" aria-label="Scroll down to About section">
        <span>Scroll</span>
        <span className="hero-scroll-arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
