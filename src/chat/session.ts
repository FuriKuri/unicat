import { type Session, type Message, type SessionStatus } from '../types';
import { getConfig } from '../config/env';

class SessionManager {
  private session: Session;

  constructor() {
    const config = getConfig();
    this.session = {
      history: [],
      currentModel: config.DEFAULT_MODEL,
      systemPrompt: config.SYSTEM_PROMPT,
      status: 'idle',
      totalCost: 0,
    };
  }

  getSession(): Session {
    return this.session;
  }

  updateStatus(status: SessionStatus): void {
    this.session.status = status;
  }

  addMessage(message: Message): void {
    this.session.history.push(message);
    if (message.usage?.cost) {
      this.session.totalCost += message.usage.cost;
    }
  }

  setSystemPrompt(prompt: string | undefined): void {
    this.session.systemPrompt = prompt;
  }

  setModel(modelId: string): void {
    this.session.currentModel = modelId;
  }
  
  clearHistory(): void {
      this.session.history = [];
      this.session.totalCost = 0;
  }
}

export const sessionManager = new SessionManager();
