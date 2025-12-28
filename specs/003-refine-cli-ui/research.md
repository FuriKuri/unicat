# Research: CLI UI Refinements

**Feature**: `003-refine-cli-ui`
**Date**: 2025-12-28

## Key Decisions

### 1. Inquirer SIGINT Handling

**Decision**: Wrap all `@inquirer` calls in a `try/catch` block to explicitly handle `ExitPromptError`.
**Rationale**:

- `@inquirer` puts stdin in raw mode and swallows `SIGINT` to perform cleanup, throwing an `ExitPromptError` instead of propagating the signal to the global listener.
- Global `process.on('SIGINT')` is ignored during active prompts.
- **Implementation**: Check `error.name === 'ExitPromptError'` and call `process.exit(0)`.

### 2. Model List Formatting

**Decision**: Use inline parenthetical format `Name (Context, Pricing)` with native `padEnd` if alignment is needed, or just simple text flow.
**Rationale**:

- User requested removal of `|` and emojis.
- "Inline Parenthetical" grouping (`Name (ctx, $)`) is standard and clean.
- Uses `chalk.dim.italic` for the metadata part as requested.

## Unknowns Resolved

- **SIGINT behavior**: Confirmed that `inquirer` blocks the global signal handler. The fix must be local to the prompt call sites.
