import { printSystemMessage } from '../cli/output';
import { addToSessionHistory } from '../chat/persistence';
import { sessionManager } from '../chat/session';

export function handleExitCommand(): void {
  // Save session context
  const session = sessionManager.getSession();
  if (session.currentModel) {
    addToSessionHistory({
      timestamp: Date.now(),
      modelId: session.currentModel,
    });
  }

  printSystemMessage('Goodbye!');
  process.exit(0);
}
