import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

export const ConfigSchema = z.object({
  OPENROUTER_API_KEY: z.string().min(1, 'OpenRouter API Key is required'),
  DEFAULT_MODEL: z.string().default('anthropic/claude-3.5-sonnet'),
  SYSTEM_PROMPT: z.string().optional(),
});

export type Config = z.infer<typeof ConfigSchema>;

let configCache: Config | null = null;

export function getConfig(): Config {
  if (configCache) return configCache;

  const result = ConfigSchema.safeParse(process.env);

  if (!result.success) {
    console.error('Invalid configuration:', result.error.format());
    process.exit(1);
  }

  configCache = result.data;
  return configCache;
}
