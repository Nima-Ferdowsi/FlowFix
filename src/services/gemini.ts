import kb from '../data/knowledge-base.txt?raw';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

function buildContents(messages: ChatMessage[]) {
  return messages.map((m) => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));
}

export async function sendMessage(
  messages: ChatMessage[],
  apiKey: string,
  onChunk: (full: string) => void,
  signal?: AbortSignal
): Promise<string> {
  const systemInstruction = {
    parts: [
      {
        text: `You are FixBot, an AI plumbing assistant for FlowFix Plumbing. Use the following company knowledge base to answer business-specific questions. For general plumbing diagnosis questions, use your training knowledge. Always be helpful, concise, and professional.\n\n${kb}`,
      },
    ],
  };

  const contents = buildContents(messages);

  const baseUrl = import.meta.env.VITE_GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta';
  const model = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.5-flash';

  const response = await fetch(
    `${baseUrl}/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction,
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
        ],
      }),
      signal,
    }
  );

  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || `Gemini API error: ${response.status}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response body');

  const decoder = new TextDecoder();
  let full = '';
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith('data: ')) continue;
      const jsonStr = trimmed.slice(6).trim();
      if (!jsonStr || jsonStr === '[DONE]') continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          full += text;
          onChunk(full);
        }
      } catch {
        // skip malformed chunks
      }
    }
  }

  return full;
}
