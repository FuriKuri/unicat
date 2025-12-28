import { marked } from 'marked';
import { markedTerminal } from 'marked-terminal';

// Initialize marked with terminal renderer
marked.use(markedTerminal() as any);

export function renderMarkdown(text: string): string {
  // marked returns a string or Promise<string>. Since we're synchronous here with terminal renderer,
  // we can cast to string, or handle potential promise if needed (unlikely with this setup).
  return marked.parse(text) as string;
}
