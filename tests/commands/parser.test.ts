import { describe, it, expect } from 'vitest';
import { parseCommand } from '../../src/commands/parser';

describe('Command Parser', () => {
  it('should parse simple command', () => {
    const result = parseCommand('/help');
    expect(result).toEqual({ command: 'help', args: [] });
  });

  it('should parse command with args', () => {
    const result = parseCommand('/model claude-3');
    expect(result).toEqual({ command: 'model', args: ['claude-3'] });
  });
  
  it('should handle multiple args', () => {
      const result = parseCommand('/system be helpful');
      expect(result).toEqual({ command: 'system', args: ['be', 'helpful'] });
  });

  it('should return null for non-commands', () => {
    const result = parseCommand('hello world');
    expect(result).toBeNull();
  });
});
