# Internal Contract: Welcome Screen

Since this is a CLI feature, the "API" is the internal function signature used to render the screen.

## Module: `src/cli/welcome.ts`

```typescript
import { SessionHistoryItem } from '../types'; // or wherever types are defined

export interface WelcomeScreenOptions {
  version: string;
  model: string;
  projectPath: string;
  userName: string;
  recentActivity: SessionHistoryItem[];
}

/**
 * Renders the welcome screen to the console.
 * @param options - Configuration for the welcome screen
 */
export function renderWelcomeScreen(options: WelcomeScreenOptions): void;
```

## Module: `src/cli/logo.ts`

```typescript
/**
 * The ASCII art logo for Unicat.
 */
export const SPIKE_LOGO: string;
```

## Module: `src/chat/history-persistence.ts` (New)

```typescript
import { SessionHistoryItem } from '../types';

/**
 * Loads the session history from disk.
 * @param limit - Max number of items to return
 */
export function loadSessionHistory(limit?: number): SessionHistoryItem[];

/**
 * Appends a new session to the history file.
 * @param item - The session to add
 */
export function addToSessionHistory(item: SessionHistoryItem): void;
```
