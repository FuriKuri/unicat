import { sessionManager } from '../chat/session';
import { printSystemMessage } from '../cli/output';

export function handleSystemCommand(args: string[]): void {
  if (args.length === 0) {
    sessionManager.setSystemPrompt(undefined);
    printSystemMessage('System prompt cleared.');
    return;
  }

  const prompt = args.join(' ');
  sessionManager.setSystemPrompt(prompt);
  printSystemMessage(`System prompt updated to: "${prompt}"`);
}
