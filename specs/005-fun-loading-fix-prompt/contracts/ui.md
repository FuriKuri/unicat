# UI Contracts

## Loading Indicator

### `startFunSpinner()`

Starts the loading spinner with a rotating humorous message.

- **Input**: None
- **Behavior**:
  - Starts `ora` spinner.
  - Sets initial text to a random message.
  - Updates text every 3000ms.
- **Output**: `void`

### `stopSpinner()`

Stops the loading spinner and clears the update interval.

- **Input**: None
- **Behavior**:
  - Stops `ora` spinner.
  - Clears `setInterval`.
- **Output**: `void`

## Internal API

### `streamChat` (Usage Update)

The usage of `streamChat` in `repl.ts` will be updated to include the system prompt.

```typescript
// src/cli/repl.ts
const messages = session.systemPrompt
  ? [{ role: 'system', content: session.systemPrompt }, ...session.history]
  : session.history;

streamChat(messages, ...);
```
