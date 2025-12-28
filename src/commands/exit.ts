import { printSystemMessage } from '../cli/output';

export function handleExitCommand(): void {
  printSystemMessage('Goodbye!');
  process.exit(0);
}
