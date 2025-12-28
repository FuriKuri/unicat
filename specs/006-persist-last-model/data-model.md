# Data Model: Persist Model Selection & Display

## Entities

### UserPreferences

Stored in `preferences.json`.

```typescript
interface UserPreferences {
  lastUsedModelId?: string;
  // Future fields can go here
}
```

## Schema (Zod)

```typescript
import { z } from 'zod';

export const UserPreferencesSchema = z.object({
  lastUsedModelId: z.string().optional(),
});
```

## State Management

### Session (Existing)

Already holds `currentModel`. We just need to sync it with `UserPreferences` on change.

```typescript
// On Startup
const prefs = loadPreferences();
if (prefs.lastUsedModelId) {
  session.currentModel = prefs.lastUsedModelId;
}

// On Change
savePreferences({ lastUsedModelId: newModelId });
```
