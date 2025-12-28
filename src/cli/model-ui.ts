import chalk from 'chalk';
import { type Model } from '../types';

export interface ModelUI {
  displayName: string;
  contextDisplay: string;
  priceDisplay: string;
  raw: Model;
}

export function toModelUI(model: Model): ModelUI {
  return {
    displayName: model.name,
    contextDisplay: `${Math.round(model.contextLength / 1024)}k context`,
    priceDisplay: `$${model.pricing.prompt}/in $${model.pricing.completion}/out`,
    raw: model,
  };
}

export function formatModelTable(models: ModelUI[]): string {
  if (models.length === 0) return '';

  const rows = models.map((m) => {
    const metadata = `(${m.contextDisplay}, ${m.priceDisplay})`;
    return `${chalk.cyan(m.displayName)} ${chalk.dim.italic(metadata)}`;
  });

  return rows.join('\n');
}
