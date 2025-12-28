# Research: Persist Model Selection & Display

**Feature**: `006-persist-last-model`
**Date**: Sun Dec 28 2025

## 1. Persistence Mechanism

### Context

We need to store the `lastUsedModelId` locally.

### Decision

Use a simple JSON file at `~/.unicat/preferences.json` (or strictly `$HOME/.unicat/preferences.json`).

### Rationale

- **Simplicity**: JSON is native to JS/TS.
- **Transparency**: User can inspect/edit the file.
- **Portability**: Standard location for CLI tools.

### Alternatives Considered

- **SQLite**: Overkill for a single string.
- **Environment Variable**: Not persistent across sessions without user manual setup.

## 2. Configuration Path

### Context

Where to store the file?

### Decision

Use `os.homedir()` joined with `.unicat`.

```typescript
import os from 'os';
import path from 'path';
const CONFIG_DIR = path.join(os.homedir(), '.unicat');
const PREFS_FILE = path.join(CONFIG_DIR, 'preferences.json');
```

## 3. Prompt Display

### Context

We need to show the model name in the prompt. Currently `src/cli/input.ts` likely uses a static prompt or `inquirer` configuration.

### Decision

Update `getUserInput` to accept a `modelName` argument (or fetch it from session) and format the prompt string dynamically.

```typescript
// src/cli/input.ts
export async function getUserInput(modelName: string): Promise<string> {
  // ... logic to display `(${modelName}) > `
}
```

### Rationale

- **Immediate Feedback**: User sees the context right where they type.
- **Minimal UI Clutter**: Avoids extra headers/footers.

## 4. Unknowns Resolved

- **Storage**: JSON in home dir.
- **Display**: Prompt prefix.
