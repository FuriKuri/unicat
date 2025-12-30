import { printSystemMessage } from '../cli/output';
import { addToSessionHistory } from '../chat/persistence';
import { sessionManager } from '../chat/session';
import { truncatePreview } from '../utils/text';

export function handleExitCommand(): void {
  // Save session context
  const session = sessionManager.getSession();
  if (session.currentModel) {
    // Find first user message for preview
    const firstUserMessage = session.history.find((m) => m.role === 'user');
    const preview = firstUserMessage
      ? truncatePreview(firstUserMessage.content)
      : undefined;

    addToSessionHistory({
      timestamp: Date.now(),
      modelId: session.currentModel,
      preview,
    });
  }

  printSystemMessage('Goodbye!');
  process.exit(0);
}
