import { z } from 'zod';
import os from 'os';
import path from 'path';
import fs from 'fs';

export const UserPreferencesSchema = z.object({
  lastUsedModelId: z.string().optional(),
});

export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

const CONFIG_DIR = path.join(os.homedir(), '.unicat');
const PREFS_FILE = path.join(CONFIG_DIR, 'preferences.json');

export function loadPreferences(): UserPreferences {
  try {
    if (!fs.existsSync(PREFS_FILE)) {
      return {};
    }

    const content = fs.readFileSync(PREFS_FILE, 'utf-8');
    const data = JSON.parse(content);
    return UserPreferencesSchema.parse(data);
  } catch (error) {
    // If loading fails (missing file, invalid JSON, validation error), return default empty prefs
    // In a real app we might want to log this debug info
    return {};
  }
}

export function savePreferences(prefs: Partial<UserPreferences>): void {
  try {
    if (!fs.existsSync(CONFIG_DIR)) {
      fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }

    // Load existing to merge
    const existing = loadPreferences();
    const merged = { ...existing, ...prefs };

    // Validate before saving to ensure we don't write bad data
    const validated = UserPreferencesSchema.parse(merged);

    fs.writeFileSync(PREFS_FILE, JSON.stringify(validated, null, 2), 'utf-8');
  } catch (error) {
    // Soft failure - logging error but not crashing app
    console.error('Failed to save preferences:', error);
  }
}
