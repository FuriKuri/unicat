# Contracts: Persistence & UI

## Persistence API (`src/config/preferences.ts`)

### `loadPreferences()`

Loads user preferences from disk.

- **Input**: None
- **Output**: `UserPreferences` (with defaults if missing/corrupt)
- **Error Handling**: Returns default object on error, does NOT throw.

### `savePreferences(prefs: Partial<UserPreferences>)`

Updates and saves user preferences to disk.

- **Input**: `Partial<UserPreferences>` (merges with existing)
- **Output**: `Promise<void>`
- **Error Handling**: Logs error but does NOT crash app (soft failure).

## UI API (`src/cli/input.ts`)

### `getUserInput(modelName: string)`

Prompts user for input with model context.

- **Input**: `modelName: string`
- **Output**: `Promise<string>`
- **Display**: `(${modelName}) > ` (colored)
