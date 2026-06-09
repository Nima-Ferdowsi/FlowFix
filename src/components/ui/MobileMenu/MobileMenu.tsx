import { useEffect, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; to: string }[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const [blurVisible, setBlurVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        setBlurVisible(true);
        setTimeout(() => setContentVisible(true), 300);
      });
    } else {
      document.body.style.overflow = '';
      setContentVisible(false);
      setBlurVisible(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex flex-col ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      } ${blurVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 ease-in-out`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div className="absolute inset-0 bg-surface/98 backdrop-blur-xl" />
      <div
        className={`relative z-10 flex flex-col h-full transition-all duration-500 ease-in-out ${
          contentVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/20">
          <Link
            to="/"
            onClick={onClose}
            className="font-headline-md text-headline-md font-bold text-primary tracking-tight"
          >
            FlowFix
          </Link>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined text-on-surface text-2xl">close</span>
          </button>
        </div>
        <nav className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
          {links.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={`text-on-surface text-3xl font-headline-md font-bold hover:text-primary transition-all duration-300 hover:scale-110 ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                transitionDelay: contentVisible ? `${i * 60}ms` : '0ms',
                transitionProperty: 'opacity, transform',
                transitionDuration: '400ms',
                transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pb-10 flex flex-col items-center gap-4">
          <a
            href="tel:8003569349"
            className="text-primary font-semibold text-lg"
          >
            (800) FLOW-FIX
          </a>
          <Link
            to="/book"
            onClick={onClose}
            className="w-full max-w-xs bg-primary text-on-primary text-center py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all active:scale-95"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}
