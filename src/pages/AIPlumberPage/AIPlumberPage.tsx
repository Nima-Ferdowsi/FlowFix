import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGeminiChat } from '../../hooks/useGeminiChat';
import EmergencyBar from '../../components/layout/EmergencyBar';
import { quickActions, aiPlumberNavItems, aiFooterColumns } from '../../data/ai-plumber';

function formatTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export default function AIPlumberPage() {
  const chatRef = useRef<HTMLDivElement>(null);
  const { messages, send, isLoading, error, clear } = useGeminiChat();
  const [input, setInput] = useState('');

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isLoading) return;
    setInput('');
    send(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
    const [showEmergency, setShowEmergency] = useState(true);


  return (
    <>
          {showEmergency && <EmergencyBar onClose={() => setShowEmergency(false)} />}
    
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-sm">
        <nav className="flex items-center justify-between px-6 py-4 w-full max-w-container-max mx-auto">
          <div className="flex items-center gap-2">
            <Link to="/" className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
              FlowFix
            </Link>
            <span className="bg-primary-container/20 text-primary px-2 py-0.5 rounded-full text-label-md font-label-md">
              AI FixBot
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {aiPlumberNavItems.map((l) => (
              <a key={l} href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:800FLOWFIX" className="hidden sm:block text-primary font-semibold">
              (800) FLOW-FIX
            </a>
            <Link
              to="/book"
              className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md hover:opacity-90 transition-all scale-95 active:scale-90"
            >
              Book Now
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-grow flex flex-col md:flex-row w-full max-w-container-max mx-auto md:p-6 gap-6 overflow-hidden">
        <section className="flex-grow flex flex-col md:h-[calc(100vh-160px)] px-margin-mobile md:px-0">
          <div className="flex-grow flex flex-col bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden glass-card">
            <div className="flex items-center justify-between px-6 py-3 border-b border-outline-variant/20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  smart_toy
                </span>
                <span className="font-semibold text-on-surface">FixBot</span>
                {isLoading && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
              </div>
              <button
                onClick={clear}
                className="text-on-surface-variant hover:text-primary transition-colors p-1"
                aria-label="New chat"
                title="Start new chat"
              >
                <span className="material-symbols-outlined">refresh</span>
              </button>
            </div>

            <div ref={chatRef} className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar" id="chat-messages">
              {error && (
                <div className="p-4 rounded-xl bg-error-container/20 text-error border border-error/20 text-body-md" role="alert">
                  <span className="font-bold">Error: </span>
                  {error}
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === 'user' ? 'bg-secondary' : 'bg-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {msg.role === 'user' ? 'person' : 'smart_toy'}
                    </span>
                  </div>
                  <div className={`space-y-2 ${msg.role === 'user' ? 'text-right' : ''}`}>
                    <div
                      className={`p-4 rounded-2xl shadow-sm whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-primary text-on-primary rounded-tr-none'
                          : 'bg-surface-container text-on-surface rounded-tl-none'
                      }`}
                    >
                      {msg.text || (
                        <span className="inline-flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-on-surface-variant animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 rounded-full bg-on-surface-variant animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 rounded-full bg-on-surface-variant animate-bounce" style={{ animationDelay: '300ms' }} />
                        </span>
                      )}
                    </div>
                    <span className="text-[12px] text-on-surface-variant ml-1">{formatTime()}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 sm:p-5 border-t border-outline-variant bg-surface-container-lowest">
              <div className="relative group">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full h-20 p-3 pb-10 rounded-xl border border-outline-variant bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-body-md text-sm"
                  placeholder="Describe your issue or ask about FlowFix services..."
                  disabled={isLoading}
                />
                {/* <div className="absolute bottom-3 left-3 flex gap-2">
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors text-label-md text-on-surface-variant"
                    type="button"
                    aria-label="Upload photo"
                  >
                    <span className="material-symbols-outlined text-[18px]">photo_camera</span>
                    Upload Photo
                  </button>
                </div> */}
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute bottom-2 right-2 bg-primary text-on-primary p-1.5 rounded-lg hover:opacity-90 transition-opacity scale-95 active:scale-90 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {quickActions.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => { setInput(''); send(chip); }}
                    disabled={isLoading}
                    className="px-3 py-1 rounded-full bg-surface-container hover:bg-primary-container/10 text-xs transition-colors border border-outline-variant disabled:opacity-40"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <aside className="w-full md:w-[280px] space-y-4 px-margin-mobile md:px-0">
          <Link
            to="/book"
            className="w-full bg-primary text-on-primary py-4 rounded-xl font-title-lg flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              calendar_today
            </span>
            Book Now
          </Link>
          <button className="w-full bg-tertiary text-on-tertiary py-4 rounded-xl font-title-lg flex items-center justify-center gap-2 shadow-lg emergency-pulse hover:scale-[1.02] active:scale-95 transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              call
            </span>
            Call Plumber
          </button>
          <button className="w-full border-2 border-primary text-primary py-4 rounded-xl font-title-lg flex items-center justify-center gap-2 hover:bg-primary/5 transition-all">
            <span className="material-symbols-outlined">support_agent</span>
            Talk to Human
          </button>
          <div className="mt-8 pt-8 border-t border-outline-variant">
            <div className="bg-secondary-container/30 p-4 rounded-xl">
              <p className="font-label-md text-on-secondary-container mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                FlowFix Guarantee
              </p>
              <p className="text-[12px] text-on-secondary-container/80">
                All AI-assisted diagnoses are reviewed by certified master plumbers upon booking. Professional, licensed,
                and insured.
              </p>
            </div>
          </div>
        </aside>
      </main>

      <footer className="w-full py-stack-lg bg-surface-container-lowest border-t border-outline-variant/30 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="md:col-span-1">
            <span className="font-headline-md-mobile text-headline-md-mobile font-black text-on-surface">FlowFix</span>
            <p className="mt-4 text-on-surface-variant text-body-md">
              &copy; 2024 FlowFix Plumbing. Licensed &amp; Insured.
            </p>
          </div>
          {aiFooterColumns.map((col) => (
            <div key={col.title} className="space-y-4">
              <h4 className="font-bold text-primary">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-on-surface-variant hover:text-tertiary transition-colors font-body-md">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>

      <button
        className="fixed bottom-6 right-6 z-[100] md:hidden bg-tertiary text-on-tertiary w-14 h-14 rounded-full flex items-center justify-center shadow-2xl emergency-pulse"
        aria-label="Emergency"
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          sos
        </span>
      </button>
    </>
  );
}
