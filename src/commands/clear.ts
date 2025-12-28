import { sessionManager } from '../chat/session';
import { printSystemMessage } from '../cli/output';

export function handleClearCommand(): void {
  sessionManager.clearHistory();
  printSystemMessage('Session history cleared.');
}
