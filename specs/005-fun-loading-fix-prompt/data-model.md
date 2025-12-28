# Data Model: Creative Loading Messages & System Prompt Fix

## Entities

### LoadingMessage

A humorous string displayed to the user while waiting for an LLM response.

**Type**: `string`

**Examples**:

- "Goblins searching for tokens..."
- "Mining meaning from bits..."
- "Trading tokens for crypto..."

### Message (Existing - Clarification)

The system prompt is treated as a transient message with `role: 'system'`.

```typescript
interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
  usage?: { ... };
}
```

**Flow**:

1.  **Configuration**: User sets `systemPrompt` in `Session`.
2.  **Runtime**: `repl.ts` creates a temporary array: `[SystemMessage, ...History]`.
3.  **API**: `streamChat` receives the full array and sends it to the LLM.

## Configuration

### System Prompt

Stored in `src/chat/session.ts` via `SessionManager`.

- **Field**: `session.systemPrompt`
- **Type**: `string | undefined`
- **Default**: `undefined` (or loaded from env/config)
