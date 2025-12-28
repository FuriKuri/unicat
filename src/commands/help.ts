import { printSystemMessage } from '../cli/output';

export function handleHelpCommand(): void {
  const helpText = `
Available Commands:
  /help, /h, /?          Show this help message
  /model, /m [id]        Switch model (interactive or direct)
  /system [prompt]       Set or clear system prompt
  /clear, /c             Clear session history
  /exit, /quit, /q       Exit application
`;
  printSystemMessage(helpText.trim());
}
