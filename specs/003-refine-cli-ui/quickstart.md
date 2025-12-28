# Quickstart: CLI UI Refinements

## Prerequisites

- **Bun**: v1.0.0+

## Setup

```bash
bun install
bun dev
```

## Usage Verification

### 1. Refined Model List

- Run `/model`.
- **Verify**: No emojis. No `|` pipes.
- **Verify**: Format is `ModelName (128k, $X/$Y)`.
- **Verify**: Metadata is dim/italic.

### 2. Shutdown Reliability

- Run app.
- At the prompt `> `, press `Ctrl+C`.
- **Verify**: App exits immediately with "Goodbye!".
- Run `/model`.
- At the selection list, press `Ctrl+C`.
- **Verify**: App exits immediately with "Goodbye!".
