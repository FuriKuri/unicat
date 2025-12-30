# Data Model: Refine Welcome Screen

## Updates

### SessionHistoryItem

Updated to include a preview of the session content.

```typescript
export interface SessionHistoryItem {
  timestamp: number;
  modelId: string;
  preview?: string; // New optional field for message preview
}
```
