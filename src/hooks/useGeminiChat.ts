import { useCallback, useRef, useState } from 'react';
import { sendMessage, type ChatMessage } from '../services/gemini';
import { initialChatMessages } from '../data/chat';

export interface UseGeminiChatReturn {
  messages: ChatMessage[];
  send: (text: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  clear: () => void;
}

export function useGeminiChat(): UseGeminiChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const send = useCallback(async (text: string) => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
    if (!apiKey) {
      setError('Gemini API key is missing. Add VITE_GEMINI_API_KEY to your .env.local file.');
      return;
    }

    setError(null);
    abortRef.current?.abort();

    const userMsg: ChatMessage = { role: 'user', text };
    const assistantMsg: ChatMessage = { role: 'model', text: '' };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setIsLoading(true);

    try {
      const history = [...messagesRef.current, userMsg];
      let accumulated = '';

      await sendMessage(
        history,
        apiKey,
        (full) => {
          accumulated = full;
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { role: 'model', text: full };
            return next;
          });
        },
        abortRef.current?.signal
      );

      if (!accumulated) {
        setMessages((prev) => prev.slice(0, -1));
        setError('Empty response from Gemini. Please try again.');
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const msg = err instanceof Error ? err.message : 'Failed to get response';
      setMessages((prev) => prev.slice(0, -1));
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    abortRef.current?.abort();
    setMessages(initialChatMessages);
    setError(null);
  }, []);

  return { messages, send, isLoading, error, clear };
}
