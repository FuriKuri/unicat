import { getConfig } from '../config/env';
import { type Message, type Model, type Session } from '../types';
import { calculateCost } from './cost';

export async function fetchModels(): Promise<Model[]> {
  const config = getConfig();
  const response = await fetch('https://openrouter.ai/api/v1/models', {
    headers: {
      // Authorization is optional for public models but good to include if we have a key
      // Some endpoints require it.
      Authorization: `Bearer ${config.OPENROUTER_API_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch models: ${response.statusText}`);
  }

  const data = (await response.json()) as any;
  // Map API response to our Model type
  // API returns { data: [ { id, name, pricing: { prompt, completion }, context_length } ] }
  return (data.data as any[]).map((m) => ({
    id: m.id,
    name: m.name,
    pricing: {
      prompt: m.pricing.prompt,
      completion: m.pricing.completion,
    },
    contextLength: m.context_length,
  }));
}

export async function* streamChat(
  messages: Message[],
  modelId: string,
  modelPricing?: Model['pricing']
): AsyncGenerator<string | { usage: any; cost: number }, void, unknown> {
  const config = getConfig();

  const response = await fetch(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'X-Title': 'llm-chat-cli',
      },
      body: JSON.stringify({
        model: modelId,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
        stream: true,
        stream_options: { include_usage: true },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter API Error: ${response.status} - ${errorText}`);
  }

  if (!response.body) throw new Error('No response body');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data: ')) continue;

        const dataStr = trimmed.slice(6);
        if (dataStr === '[DONE]') continue;

        try {
          const data = JSON.parse(dataStr);

          // Handle content delta
          if (data.choices && data.choices[0]?.delta?.content) {
            yield data.choices[0].delta.content;
          }

          // Handle usage stats (usually in the last chunk)
          if (data.usage) {
            let cost = 0;
            if (modelPricing) {
              cost = calculateCost(data.usage, modelPricing);
            }
            yield { usage: data.usage, cost };
          }
        } catch (e) {
          // Ignore parse errors for partial lines (though we try to split by newline)
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
