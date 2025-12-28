import { type Pricing, type MessageUsage } from '../types';

export function calculateCost(usage: Omit<MessageUsage, 'cost'>, pricing: Pricing): number {
  const promptCost = (usage.prompt_tokens / 1_000_000) * parseFloat(pricing.prompt);
  const completionCost = (usage.completion_tokens / 1_000_000) * parseFloat(pricing.completion);
  return promptCost + completionCost;
}
