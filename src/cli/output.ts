import chalk from 'chalk';
import ora from 'ora';
import { renderMarkdown } from '../utils/markdown';
import { getRandomLoadingMessage } from '../utils/loading-messages';

export const spinner = ora({
  text: 'Thinking...',
  color: 'cyan',
});

let spinnerInterval: ReturnType<typeof setInterval> | null = null;

export function startFunSpinner(): void {
  spinner.text = getRandomLoadingMessage();
  spinner.start();

  if (spinnerInterval) clearInterval(spinnerInterval);

  spinnerInterval = setInterval(() => {
    spinner.text = getRandomLoadingMessage();
  }, 3000);
}

export function stopSpinner(): void {
  spinner.stop();
  if (spinnerInterval) {
    clearInterval(spinnerInterval);
    spinnerInterval = null;
  }
}

export function printAssistantPrefix(modelName: string): void {
  process.stdout.write(chalk.green(`\n${modelName}: `));
}

export function printStreamChunk(chunk: string): void {
  process.stdout.write(chunk);
}

export function printMarkdown(content: string): void {
  console.log(renderMarkdown(content));
}

export function printError(message: string): void {
  console.error(chalk.red(`Error: ${message}`));
}

export function clearScreen(): void {
  // \x1b[2J  - Clear entire screen
  // \x1b[3J  - Clear scrollback buffer
  // \x1b[H   - Move cursor to home position
  const code = '\x1b[2J\x1b[3J\x1b[H';

  if (process.stdout.isTTY) {
    process.stdout.write(code);
  }
}

export function formatSystemMessage(message: string): string {
  return chalk.italic.dim(message);
}

export function printSystemMessage(message: string): void {
  console.log(formatSystemMessage(`[System] ${message}`));
}
