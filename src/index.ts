import { startRepl } from './cli/repl';
import { logger } from './utils/logger';
import { printSystemMessage } from './cli/output';
import { addToSessionHistory } from './chat/persistence';
import { sessionManager } from './chat/session';
import { truncatePreview } from './utils/text';

async function main() {
  // Handle SIGINT (Ctrl+C)
  process.on('SIGINT', () => {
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

    process.stdout.write('\n'); // Move to new line
    printSystemMessage('Goodbye!');
    process.exit(0);
  });

  try {
    await startRepl();
  } catch (error) {
    logger.error('Fatal error:', error);
    process.exit(1);
  }
}

main();
