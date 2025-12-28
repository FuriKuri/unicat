import chalk from 'chalk';
import { type MessageUsage } from '../types';

export function displayCostSummary(usage: MessageUsage, totalSessionCost: number): void {
  const costStr = `$${usage.cost.toFixed(5)}`;
  const totalStr = `$${totalSessionCost.toFixed(4)}`;
  
  console.log(chalk.gray(
    `\nStats: ${usage.prompt_tokens} prompt + ${usage.completion_tokens} completion = ${usage.prompt_tokens + usage.completion_tokens} tokens` +
    ` | Cost: ${costStr} (Session: ${totalStr})`
  ));
}
