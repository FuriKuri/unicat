# Internal Contract: Refine Welcome Screen

## Module: `src/cli/welcome.ts`

Updates to `renderWelcomeScreen` implementation (signature remains same).

## Module: `src/chat/persistence.ts`

Updates to `addToSessionHistory` to accept an item with `preview`.

```typescript
export function addToSessionHistory(item: SessionHistoryItem): void;
```
