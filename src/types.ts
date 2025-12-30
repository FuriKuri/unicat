export interface Pricing {
  prompt: string;
  completion: string;
}

export interface Model {
  id: string;
  name: string;
  pricing: Pricing;
  contextLength: number;
}

export interface MessageUsage {
  prompt_tokens: number;
  completion_tokens: number;
  cost: number;
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  usage?: MessageUsage;
}

export type SessionStatus = 'idle' | 'loading' | 'streaming';

export interface Session {
  history: Message[];
  currentModel: string;
  systemPrompt?: string;
  status: SessionStatus;
  totalCost: number;
}

export interface SessionHistoryItem {
  timestamp: number; // Unix timestamp in milliseconds
  modelId: string; // ID of the model used
  preview?: string; // Preview of the first user message
}

export interface WelcomeScreenOptions {
  version: string;
  model: string;
  projectPath: string;
  userName: string;
  recentActivity: SessionHistoryItem[];
}
