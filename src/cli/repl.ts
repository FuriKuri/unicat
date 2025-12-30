import { getUserInput } from './input';
import {
  printAssistantPrefix,
  printStreamChunk,
  startFunSpinner,
  stopSpinner,
  printError,
  clearScreen,
} from './output';
import { displayCostSummary } from './cost-display';
import { dispatchCommand } from '../commands/dispatcher';
import { sessionManager } from '../chat/session';
import { streamChat } from '../llm/openrouter';
import { truncateHistory } from '../chat/history';
import type { Message } from '../types';
import { renderWelcomeScreen, detectUserName } from './welcome';
import { loadPreferences } from '../config/preferences';
import { loadSessionHistory } from '../chat/persistence';
import packageJson from '../../package.json';

// Pricing cache (mock for MVP, in real app fetched from API)
const mockPricing = { prompt: '5.00', completion: '15.00' };

export async function startRepl() {
  clearScreen();

  // Load preferences
  const prefs = loadPreferences();
  if (prefs.lastUsedModelId) {
    sessionManager.setModel(prefs.lastUsedModelId);
  }

  // Load History
  const recentActivity = loadSessionHistory();

  // Render Welcome Screen
  renderWelcomeScreen({
    version: packageJson.version,
    model: sessionManager.getSession().currentModel,
    projectPath: process.cwd(),
    userName: detectUserName(),
    recentActivity,
  });

  // Removed old system messages since welcome screen covers it
  // printSystemMessage(
  //   `Welcome to unicat! Model: ${sessionManager.getSession().currentModel}`
  // );
  // printSystemMessage(`Type '/help' for commands, '/exit' to quit.`);

  while (true) {
    const session = sessionManager.getSession();
    const input = await getUserInput(session.currentModel);
    if (!input) continue;

    // Command handling
    if (input.startsWith('/')) {
      const [commandName, ...args] = input.slice(1).trim().split(/\s+/);
      if (commandName) {
        await dispatchCommand(commandName, args);
      }
      continue;
    }

    // Add user message
    sessionManager.addMessage({ role: 'user', content: input });

    // Truncate history if needed
    session.history = truncateHistory(session.history);

    // Prepare assistant response
    let assistantContent = '';
    startFunSpinner();

    try {
      const messages: Message[] = session.systemPrompt
        ? [
            { role: 'system', content: session.systemPrompt },
            ...session.history,
          ]
        : session.history;

      const stream = streamChat(messages, session.currentModel, mockPricing);

      let firstChunk = true;
      let finalUsage = null;
      let finalCost = 0;

      for await (const chunk of stream) {
        if (firstChunk) {
          stopSpinner();
          printAssistantPrefix(session.currentModel);
          firstChunk = false;
        }

        if (typeof chunk === 'string') {
          printStreamChunk(chunk);
          assistantContent += chunk;
        } else {
          // Usage chunk
          finalUsage = chunk.usage;
          finalCost = chunk.cost;
        }
      }

      process.stdout.write('\n'); // End of stream newline

      if (assistantContent) {
        sessionManager.addMessage({
          role: 'assistant',
          content: assistantContent,
          usage: finalUsage ? { ...finalUsage, cost: finalCost } : undefined,
        });
      }

      if (finalUsage) {
        displayCostSummary(
          { ...finalUsage, cost: finalCost },
          sessionManager.getSession().totalCost
        );
      }
    } catch (error: any) {
      stopSpinner();
      printError(error.message || 'Unknown error');
    }
  }
}
