# Research: Creative Loading Messages & System Prompt Fix

**Feature**: `005-fun-loading-fix-prompt`
**Date**: Sun Dec 28 2025

## 1. Dynamic Loading Messages

### Context

The current loading indicator is a static "Thinking..." text provided by the `ora` library in `src/cli/output.ts`. The requirement is to display humorous messages that change every ~3 seconds.

### Decision

Implement a `startFunSpinner()` function in `src/cli/output.ts` (or modify the existing `spinner` usage).

- **Storage**: Store the list of messages in `src/utils/loading-messages.ts` (new file) to separate content from display logic.
- **Logic**: Use `setInterval` to pick a random message from the list and update `spinner.text`.
- **Cleanup**: Ensure `clearInterval` is called when the spinner stops.

### Rationale

- **Separation of Concerns**: Keeping text content out of the main UI logic makes it easier to update/localize later.
- **User Experience**: A changing message makes the application feel more "alive" during long waits.
- **Simplicity**: `setInterval` is sufficient; no complex state management is needed.

### Alternatives Considered

- **Streaming updates**: Overkill for simple text rotation.
- **One-time random message**: Easier, but doesn't solve the "long wait" boredom as effectively (and spec requires rotation).

## 2. System Prompt Injection

### Context

The user-configured system prompt is stored in `SessionManager` but is currently ignored during the API call in `src/cli/repl.ts`. The `streamChat` function in `src/llm/openrouter.ts` only receives the message history.

### Decision

Modify the call site in `src/cli/repl.ts` to prepend the system prompt to the message array passed to `streamChat`.

```typescript
const messages = session.systemPrompt
  ? [{ role: 'system', content: session.systemPrompt }, ...session.history]
  : session.history;

const stream = streamChat(messages, ...);
```

### Rationale

- **Non-Destructive**: Does not alter the persistent chat history (user doesn't need to see the system prompt repeatedly in their history view).
- **API Compliance**: Adheres to the standard "system" role usage for LLMs.
- **Centralized Control**: `repl.ts` manages the flow, so it's the right place to assemble the payload.

### Alternatives Considered

- **Add to History**: We could push the system prompt to `session.history` at start.
  - _Pros_: Simpler call site.
  - _Cons_: Messes up history management (need to filter it out for display, or if user changes prompt mid-session).
- **Modify `streamChat` signature**: Pass system prompt as a separate argument.
  - _Pros_: Explicit API.
  - _Cons_: Requires changing the internal contract of `streamChat` and `fetch` logic. Prepending messages is a cleaner pattern for the "Provider" abstraction since the provider just expects a list of messages.

## 3. Unknowns Resolved

- **"Fetching models" location**: Confirmed it is likely user confusion with "Thinking..." or `spinner.start('Fetching models...')` in `/model` command. We will ensure the chat loop uses the fun messages.
- **API Payload Construction**: Confirmed that `streamChat` maps the input array directly. Prepending is safe.
