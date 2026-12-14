import { useEffect, useRef, useState } from 'react';

const MENU_ITEMS: Array<{ label: string; href: string; primary?: boolean }> = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Visit Us', href: '#visit' },
  { label: 'Book Appointment', href: '#appointment', primary: true },
];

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

        {/* Right corner: sirf three-line menu */}
        <div className="nav-actions">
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
            <a
              key={item.href}
              href={item.href}
              className={item.primary ? 'menu-cta' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
