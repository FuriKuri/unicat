import { startRepl } from './cli/repl';
import { logger } from './utils/logger';
import { printSystemMessage } from './cli/output';

async function main() {
  // Handle SIGINT (Ctrl+C)
  process.on('SIGINT', () => {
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
