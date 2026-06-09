import { useEffect, useRef, useState } from 'react';
import { useGeminiChat } from '../../hooks/useGeminiChat';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, send, isLoading, error, clear } = useGeminiChat();
  const chatRef = useRef<HTMLDivElement>(null);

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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] group">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 glass-card rounded-2xl shadow-2xl border border-outline-variant/30 overflow-hidden">
          <div className="bg-primary p-4 text-on-primary flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">smart_toy</span>
              <span className="font-semibold">FixBot</span>
              {isLoading && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
            </div>
            <div className="flex items-center gap-1">
              <button onClick={clear} className="hover:opacity-70 transition-opacity p-1 text-sm" aria-label="New chat">
                <span className="material-symbols-outlined text-[18px]">refresh</span>
              </button>
              <button onClick={() => { setIsOpen(false); clear(); }} className="hover:opacity-70 transition-opacity p-1" aria-label="Close chat">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </div>
          <div ref={chatRef} className="h-72 p-4 overflow-y-auto bg-surface-container-lowest/50 text-sm space-y-4 custom-scrollbar">
            {error && (
              <div className="p-3 rounded-xl bg-error-container/20 text-error border border-error/20 text-[12px]">
                {error}
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.text ? (
                  <div
                    className={`p-3 rounded-2xl whitespace-pre-wrap max-w-[85%] text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-on-primary rounded-tr-none'
                        : 'bg-surface-container text-on-surface rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                ) : (
                  <div className="p-3 rounded-2xl bg-surface-container text-on-surface rounded-tl-none">
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-outline-variant/20 bg-white">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 border-none focus:ring-0 text-sm p-1 outline-none"
                placeholder="Ask about plumbing or services..."
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="text-primary disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary text-on-primary h-14 px-6 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all"
        aria-label="Toggle chat"
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          forum
        </span>
        <span className="font-semibold">FixBot: Ask me anything</span>
      </button>
    </div>
  );
}
