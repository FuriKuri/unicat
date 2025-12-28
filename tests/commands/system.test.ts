import { describe, it, expect } from 'vitest';
import { handleSystemCommand } from '../../src/commands/system';
import { sessionManager } from '../../src/chat/session';

describe('System Command', () => {
    it('should update system prompt', () => {
        handleSystemCommand(['be', 'helpful']);
        expect(sessionManager.getSession().systemPrompt).toBe('be helpful');
    });

    it('should clear system prompt if no args', () => {
        sessionManager.setSystemPrompt('existing');
        handleSystemCommand([]);
        expect(sessionManager.getSession().systemPrompt).toBeUndefined();
    });
});
