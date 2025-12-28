# Research: CLI UI Enhancements

**Feature**: `002-enhance-cli-ui`
**Date**: 2025-12-28

## Key Decisions

### 1. Terminal Clearing Strategy

**Decision**: Use native ANSI Escape Codes via `process.stdout.write`.
**Rationale**:

- Lightweight: No need for external dependencies like `clear` or `cli-clear` for a single function.
- Universal: Works on macOS, Linux, and modern Windows (Terminal/VS Code).
- **Sequence**: `\x1b[2J\x1b[3J\x1b[H` (Clears screen + Clears Scrollback + Resets Cursor).

### 2. Model List Layout

**Decision**: Native String Padding (`padEnd`) with manual width calculation.
**Rationale**:

- Zero-dependency approach aligned with "Minimalist Philosophy".
- Full control over `chalk` integration (apply colors _after_ padding to avoid length calculation errors with ANSI codes).
- Simple data shape (3 columns: Name, Context, Price) does not require complex wrapping logic of `cli-table3` or `columnify`.

### 3. Signal Handling (Graceful Exit)

**Decision**: Use `process.on('SIGINT', ...)` in `src/index.ts`.
**Rationale**:

- Standard Node.js/Bun pattern.
- Allows intercepting `Ctrl+C` to print a goodbye message and ensure the cursor is restored/newlines added before exit.

## Unknowns Resolved

- **Terminal Clearing**: Validated that `\x1b[3J` is the key addition for clearing scrollback history, mimicking the Unix `clear` command behavior.
- **Column Layout**: Confirmed that native `padEnd` is sufficient and performant for the expected dataset size (<50 models).
