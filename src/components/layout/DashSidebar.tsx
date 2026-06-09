import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { dashSidebarLinks } from '../../data/sidebar';

interface DashSidebarProps {
  active?: 'overview' | 'appointments' | 'commercial' | 'billing' | 'support';
  isOpen?: boolean;
  onClose?: () => void;
}

export default function DashSidebar({ active = 'overview', isOpen = false, onClose = () => {} }: DashSidebarProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[70] md:hidden" onClick={onClose} />
      )}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-[80] h-screen w-72
          bg-surface-container-lowest border-r border-outline-variant/30
          flex flex-col shrink-0
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="px-6 py-8 flex items-center justify-between">
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
            FlowFix
          </Link>
          <button className="md:hidden text-on-surface-variant" onClick={onClose} aria-label="Close sidebar">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {dashSidebarLinks.map((link) => {
            const isActiveLink = link.key === active;
            return (
              <Link
                key={link.key}
                to={link.to}
                onClick={onClose}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group ${
                  isActiveLink
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-primary-container/10'
                }`}
              >
                <span className="material-symbols-outlined">{link.icon}</span>
                <span className="font-body-md">{link.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-6">
          <div className="bg-secondary-container rounded-2xl p-4 space-y-stack-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-on-secondary-container">Gold Plan</span>
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
            </div>
            <div className="text-body-md font-bold text-on-secondary-container">Maintenance Active</div>
            <div className="w-full bg-outline-variant/30 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-3/4" />
            </div>
            <p className="text-xs text-on-secondary-container/70">Next inspection in 12 days</p>
          </div>
        </div>
      </aside>
    </>
  );
}
