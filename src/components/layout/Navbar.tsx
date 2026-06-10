import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import MobileMenu from '../ui/MobileMenu/MobileMenu';

interface NavbarProps {
  emergencyVisible?: boolean;
  showAiBadge?: boolean;
}

const navLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'About', to: '/about' },
  { label: 'AI Plumber', to: '/ai' },
];

export default function Navbar({ emergencyVisible = true, showAiBadge = false }: NavbarProps) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 transition-all duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 w-full max-w-container-max mx-auto">
          <div className="flex items-center gap-2">
            <Link to="/" className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
              FlowFix
            </Link>
            {showAiBadge && (
              <span className="bg-primary-container/20 text-primary px-2 py-0.5 rounded-full text-label-md font-label-md">
                <span className="lg:hidden">AI</span>
                <span className="hidden lg:inline">AI FixBot</span>
              </span>
            )}
          </div>
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`transition-colors ${pathname === link.to ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-3">
            <a
              href="tel:8003569349"
              className="hidden sm:block font-semibold text-primary"
            >
              (800) FLOW-FIX
            </a>
            <Link
              to="/book"
              className="bg-primary text-on-primary px-6 py-2 rounded-lg font-semibold hover:bg-primary-container transition-all scale-95 active:scale-90"
            >
             {showAiBadge?'Book':'Book Now'}
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors"
              aria-label="Open menu"
              type="button"
            >
              <span className="material-symbols-outlined text-on-surface text-2xl">menu</span>
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} links={navLinks} />
    </>
  );
}
