import type { ChatMessage } from '../services/gemini';

export const initialChatMessages: ChatMessage[] = [
  {
    role: 'model',
    text: "Hello! I'm FixBot. I can help diagnose your plumbing issues or answer questions about FlowFix services. What's going on?",
  },
];
