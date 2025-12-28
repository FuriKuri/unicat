import { type Message } from '../types';

/**
 * Truncates history to fit within context limits.
 * For now, simple truncation based on count to keep it simple as we don't have tokenizer locally.
 * In a real scenario, this would estimate tokens.
 * 
 * Strategy: Always keep system prompt (if exists) + last N messages.
 */
export function truncateHistory(history: Message[], maxMessages = 20): Message[] {
    if (history.length <= maxMessages) return history;

    const systemMessage = history.find(m => m.role === 'system');
    const recentMessages = history.slice(-maxMessages);
    
    // Ensure we don't duplicate system message if it's already in recent
    if (systemMessage && !recentMessages.includes(systemMessage)) {
        return [systemMessage, ...recentMessages];
    }
    
    return recentMessages;
}
