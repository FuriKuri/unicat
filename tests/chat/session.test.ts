import { describe, it, expect, beforeEach } from 'vitest';
import { sessionManager } from '../../src/chat/session';

describe('SessionManager', () => {
  beforeEach(() => {
    sessionManager.clearHistory();
    sessionManager.setModel('test-model');
    sessionManager.setSystemPrompt(undefined);
  });

  it('should initialize with default values', () => {
    const session = sessionManager.getSession();
    expect(session.history).toEqual([]);
    expect(session.status).toBe('idle');
    expect(session.totalCost).toBe(0);
  });

  it('should add messages and update cost', () => {
    sessionManager.addMessage({
      role: 'user',
      content: 'Hello',
      usage: { prompt_tokens: 10, completion_tokens: 0, cost: 0.001 },
    });

    const session = sessionManager.getSession();
    expect(session.history).toHaveLength(1);
    expect(session.totalCost).toBe(0.001);
  });

  it('should update session status', () => {
    sessionManager.updateStatus('loading');
    expect(sessionManager.getSession().status).toBe('loading');
  });

  it('should update system prompt', () => {
    sessionManager.setSystemPrompt('Be helpful');
    expect(sessionManager.getSession().systemPrompt).toBe('Be helpful');
  });
  
  it('should update current model', () => {
      sessionManager.setModel('gpt-4');
      expect(sessionManager.getSession().currentModel).toBe('gpt-4');
  });

  it('should clear history', () => {
      sessionManager.addMessage({ role: 'user', content: 'hi' });
      sessionManager.clearHistory();
      expect(sessionManager.getSession().history).toEqual([]);
      expect(sessionManager.getSession().totalCost).toBe(0);
  });
});
