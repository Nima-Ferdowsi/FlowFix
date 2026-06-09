interface EmergencyBarProps {
  onClose?: () => void;
}

export default function EmergencyBar({ onClose }: EmergencyBarProps) {
  return (
    <header className="relative w-full py-2 bg-tertiary-container text-on-tertiary-container shadow-md flex items-center justify-center space-x-2 font-label-md text-label-md z-[60]">
      <span className="material-symbols-outlined text-on-tertiary-container">warning</span>
      <span>EMERGENCY ALERT: 24/7 Technicians available in your area.</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 opacity-90 hover:opacity-100 transition-opacity"
          aria-label="Close emergency alert"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      )}
    </header>
  );
}
