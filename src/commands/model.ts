import {
  printSystemMessage,
  printError,
  startFunSpinner,
  stopSpinner,
} from '../cli/output';
import { fetchModels } from '../llm/openrouter';
import { sessionManager } from '../chat/session';
import { select } from '@inquirer/prompts';
import { toModelUI } from '../cli/model-ui';
import { safeInput } from '../cli/input';
import chalk from 'chalk';
import { savePreferences } from '../config/preferences';

export async function handleModelCommand(args: string[]): Promise<void> {
  // If arg provided, try to switch directly
  if (args.length > 0 && args[0]) {
    const modelId = args[0];
    sessionManager.setModel(modelId);
    savePreferences({ lastUsedModelId: modelId });
    printSystemMessage(`Switched model to: ${modelId}`);
    return;
  }

  // Interactive selection
  try {
    startFunSpinner();
    const models = await fetchModels();
    stopSpinner();

    if (models.length === 0) {
      printError('No models found.');
      return;
    }

    // Sort models by name or id
    models.sort((a, b) => a.name.localeCompare(b.name));

    const modelUIs = models.map(toModelUI);

    const selectedId = await safeInput(
      () =>
        select({
          message: 'Select a model:',
          choices: modelUIs.map((ui) => {
            const metadata = `(${ui.contextDisplay}, ${ui.priceDisplay})`;
            return {
              name: `${ui.displayName} ${chalk.dim.italic(metadata)}`,
              value: ui.raw.id,
            };
          }),
          pageSize: 20,
        }),
      sessionManager.getSession().currentModel
    );

    sessionManager.setModel(selectedId);
    savePreferences({ lastUsedModelId: selectedId });
    printSystemMessage(`Switched model to: ${selectedId}`);
  } catch (error: any) {
    stopSpinner();
    printError(`Failed to fetch models: ${error.message}`);
  }
}
