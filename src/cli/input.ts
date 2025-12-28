import { input } from '@inquirer/prompts';
import chalk from 'chalk';
import { printSystemMessage } from './output';

export async function safeInput<T>(
  promptFn: () => Promise<T>,
  fallbackValue: T
): Promise<T> {
  try {
    return await promptFn();
  } catch (error: any) {
    if (error.name === 'ExitPromptError') {
      process.stdout.write('\n');
      printSystemMessage('Goodbye!');
      process.exit(0);
    }
    throw error;
  }
}

export async function getUserInput(modelName?: string): Promise<string> {
  try {
    const promptPrefix = modelName
      ? `(${chalk.yellow(modelName)}) ${chalk.cyan('>')}`
      : chalk.cyan('>');

    const answer = await safeInput(
      () =>
        input({
          message: promptPrefix,
          transformer: (val) => val,
        }),
      ''
    );
    return answer.trim();
  } catch (error) {
    return '';
  }
}
