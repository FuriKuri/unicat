# Quickstart: Testing Persistence & Display

## Prerequisites

- `bun install`

## 1. Test Persistence

1.  Run `bun start`.
2.  Note the current model (should be default if first run).
3.  Change model: `/model gpt-4o` (or pick from list).
4.  Exit: `/exit`.
5.  Run `bun start` again.
6.  **Verify**: The model selected in step 3 is active immediately.

## 2. Test Prompt Display

1.  Run `bun start`.
2.  **Verify**: The input prompt looks like `(model-name) >`.
3.  Change model: `/model claude-3-opus`.
4.  **Verify**: The input prompt immediately updates to `(claude-3-opus) >`.

## 3. Test Corruption Resilience

1.  Manually edit `~/.unicat/preferences.json` and put invalid JSON (e.g., `{ broken`).
2.  Run `bun start`.
3.  **Verify**: App starts with default model (no crash).
4.  Change model and exit.
5.  **Verify**: `preferences.json` is overwritten with valid JSON.
