import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { crmSidebarLinks } from '../../data/sidebar';

interface CRMSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CRMSidebar({ isOpen, onClose }: CRMSidebarProps) {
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
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />
      )}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50 h-screen w-64
          bg-[#020617] border-r border-[#334155] flex flex-col shrink-0
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="px-6 py-8 flex items-center justify-between">
          <Link to="/" className="block">
            <h1 className="font-['Lexend'] text-[32px] leading-[40px] font-bold text-[#3b82f6] tracking-tight">FlowFix</h1>
            <p className="text-[10px] uppercase tracking-widest text-[#94a3b8] font-bold mt-1">
              Admin Control Panel
            </p>
          </Link>
          <button className="md:hidden text-[#94a3b8]" onClick={onClose} aria-label="Close sidebar">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {crmSidebarLinks.map((link, i) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={onClose}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                i === 0
                  ? 'bg-[#3b82f6]/10 text-[#3b82f6]'
                  : 'text-[#94a3b8] hover:bg-[#1e293b] hover:text-[#f1f5f9]'
              }`}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              <span className="text-[14px] leading-[20px] tracking-[0.05em] font-semibold">{link.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-[#334155]">
          <div className="bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] p-4 rounded-xl border border-white/5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#3b82f6]/20 bg-[#1e293b] flex items-center justify-center">
                <span className="font-bold text-sm text-[#3b82f6]">JW</span>
              </div>
              <div>
                <p className="text-[14px] leading-[20px] font-bold text-[#f1f5f9] tracking-[0.05em]">James Wilson</p>
                <p className="text-[11px] text-[#94a3b8]">Fleet Manager</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
