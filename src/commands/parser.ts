export interface CommandParseResult {
  command: string;
  args: string[];
}

export function parseCommand(input: string): CommandParseResult | null {
  const trimmed = input.trim();
  if (!trimmed.startsWith('/')) return null;

  const parts = trimmed.slice(1).split(/\s+/);
  if (parts.length === 0 || !parts[0]) return null;
  
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);

  return { command, args };
}
