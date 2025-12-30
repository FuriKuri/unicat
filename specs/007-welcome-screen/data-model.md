# Data Model: Welcome Screen

## Entities

### SessionHistoryItem

Represents a single past session.

```typescript
export interface SessionHistoryItem {
  timestamp: number; // Unix timestamp in milliseconds
  modelId: string; // ID of the model used (e.g., "anthropic/claude-3-opus")
}
```

### SessionHistory

Collection of past sessions.

```typescript
export type SessionHistory = SessionHistoryItem[];
```

### WelcomeScreenOptions

Configuration for rendering the welcome screen.

```typescript
export interface WelcomeScreenOptions {
  version: string;
  model: string;
  projectPath: string;
  userName: string;
  recentActivity: SessionHistoryItem[];
}
```

## Persistence

- **File**: `~/.unicat/history.json` (or platform specific config dir)
- **Format**: JSON array of `SessionHistoryItem`
- **Limit**: Store last 50, display last 3-5.
