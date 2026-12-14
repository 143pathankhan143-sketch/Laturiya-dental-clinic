import { useEffect, useRef, useState } from 'react';

const WHATSAPP_LINK =
  'https://wa.me/917350048499?text=' +
  encodeURIComponent(
    'Namaste Laturiya Dental Care, I would like to book an appointment. Please let me know the available slots.',
  );

const MENU_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Results', href: '#results' },
  { label: 'Visit Us', href: '#visit' },
];

/** Official WhatsApp glyph (white on WhatsApp green). */
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 448 512" className="whatsapp-official-icon" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-22.4-54.6-30.7-74.6-7.9-19.6-16.2-17-22.4-17.3-5.9-.2-12.6-.2-19.4-.2-6.6 0-17.3 2.5-26.4 12.5-9.1 10-34.7 34-34.7 82.9 0 49 35.6 96.2 40.6 102.9 5 6.7 70.2 107.2 170.1 150.3 23.9 10.4 42.4 16.5 56.9 21.2 24 7.6 45.9 6.5 63.3 3.9 19.3-2.9 59.2-24.2 67.6-47.6 8.4-23.3 8.4-43.3 5.9-47.5-2.5-4.2-9.1-6.9-14.6-9.7z"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on Escape or on a click outside the header.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={navRef} className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Left: sirf logo + naam */}
        <a
          href="#top"
          className="nav-brand"
          aria-label="Laturiya Dental Care — home"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/images/logo.png" alt="Laturiya Dental Care logo" className="nav-logo" />
          <span className="nav-brand-text">
            <strong>Laturiya</strong>
            <small>Dental Care · Latur</small>
          </span>
        </a>

        {/* Right corner: WhatsApp logo + three-line menu */}
        <div className="nav-actions">
          <a
            className="nav-whatsapp"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Laturiya Dental Care on WhatsApp"
            title="WhatsApp par baat karein"
          >
            <WhatsAppIcon />
          </a>

          <button
            type="button"
            className={`nav-menu-btn${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="site-menu" className="nav-menu-panel" aria-label="Site menu">
          {MENU_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
