import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  loadPreferences,
  savePreferences,
  UserPreferencesSchema,
} from '../../src/config/preferences';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Mock fs and os to prevent writing to real home dir
const MOCK_HOME = path.join(
  os.tmpdir(),
  'unicat-test-' + Math.random().toString(36).substring(7)
);
const MOCK_CONFIG_DIR = path.join(MOCK_HOME, '.unicat');
const MOCK_PREFS_FILE = path.join(MOCK_CONFIG_DIR, 'preferences.json');

describe('UserPreferences', () => {
  // Save original methods
  const originalHomedir = os.homedir;

  beforeEach(() => {
    // Mock homedir
    os.homedir = () => MOCK_HOME;

    // Clean up mock dir if exists
    if (fs.existsSync(MOCK_HOME)) {
      fs.rmSync(MOCK_HOME, { recursive: true, force: true });
    }

    // Reset modules to pick up new homedir mock
    vi.resetModules();
  });

  afterEach(() => {
    // Restore homedir
    os.homedir = originalHomedir;

    // Clean up
    if (fs.existsSync(MOCK_HOME)) {
      fs.rmSync(MOCK_HOME, { recursive: true, force: true });
    }
  });

  it('should return empty object if file does not exist', async () => {
    // Need to re-import because the module captures os.homedir() at top level
    const { loadPreferences } = await import('../../src/config/preferences');
    const prefs = loadPreferences();
    expect(prefs).toEqual({});
  });

  it('should save and load preferences', async () => {
    const { loadPreferences, savePreferences } =
      await import('../../src/config/preferences');
    const prefs = { lastUsedModelId: 'gpt-4o' };
    savePreferences(prefs);

    const loaded = loadPreferences();
    expect(loaded).toEqual(prefs);
    expect(fs.existsSync(MOCK_PREFS_FILE)).toBe(true);
  });

  it('should merge preferences when saving', async () => {
    const { loadPreferences, savePreferences } =
      await import('../../src/config/preferences');

    // Save first time
    savePreferences({ lastUsedModelId: 'model-a' });

    // Save second time
    savePreferences({ lastUsedModelId: 'model-b' });

    const loaded = loadPreferences();
    expect(loaded.lastUsedModelId).toBe('model-b');
  });

  it('should handle corrupt JSON gracefully', async () => {
    const { loadPreferences } = await import('../../src/config/preferences');

    // Create dir
    fs.mkdirSync(MOCK_CONFIG_DIR, { recursive: true });
    // Write bad JSON
    fs.writeFileSync(MOCK_PREFS_FILE, '{ broken json');

    const prefs = loadPreferences();
    expect(prefs).toEqual({});
  });

  it('should validate schema', async () => {
    const { loadPreferences } = await import('../../src/config/preferences');

    fs.mkdirSync(MOCK_CONFIG_DIR, { recursive: true });
    // Write data that doesn't match schema (e.g. number instead of string)
    fs.writeFileSync(MOCK_PREFS_FILE, JSON.stringify({ lastUsedModelId: 123 }));

    // Should fallback to default because validation fails
    const prefs = loadPreferences();
    expect(prefs).toEqual({});
  });
});
