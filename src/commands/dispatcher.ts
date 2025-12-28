import { handleHelpCommand } from './help';
import { handleClearCommand } from './clear';
import { handleExitCommand } from './exit';
import { handleSystemCommand } from './system';
import { handleModelCommand } from './model';
import { printError } from '../cli/output';

type CommandHandler = (args: string[]) => Promise<void> | void;

const commands: Record<string, CommandHandler> = {
  help: handleHelpCommand,
  h: handleHelpCommand,
  '?': handleHelpCommand,
  
  clear: handleClearCommand,
  c: handleClearCommand,
  
  exit: handleExitCommand,
  quit: handleExitCommand,
  q: handleExitCommand,
  
  system: handleSystemCommand,
  
  model: handleModelCommand,
  m: handleModelCommand,
};

export async function dispatchCommand(command: string, args: string[]): Promise<void> {
  const handler = commands[command.toLowerCase()];
  
  if (handler) {
    await handler(args);
  } else {
    printError(`Unknown command: /${command}. Type /help for available commands.`);
  }
}
