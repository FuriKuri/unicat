# Implementation Plan: CLI UI Enhancements

**Branch**: `002-enhance-cli-ui` | **Date**: 2025-12-28 | **Spec**: [specs/002-enhance-cli-ui/spec.md](../spec.md)
**Input**: Feature specification from `/specs/002-enhance-cli-ui/spec.md`

## Summary

Enhance the CLI User Interface to provide a cleaner, more readable, and robust experience. This includes clearing the terminal on startup, improving message formatting with model prefixes, creating a rich model selection UI with columns and emojis, and ensuring graceful shutdown handling.

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**:

- `chalk` (Terminal styling)
- `ora` (Spinners - existing)
- `marked-terminal` (Markdown rendering - existing)
- `@inquirer/prompts` (Input handling - existing)
- **NEEDS CLARIFICATION**: How to reliably clear terminal screen across platforms (ANSI codes vs library)?
- **NEEDS CLARIFICATION**: How to implement column layout for model list in terminal?
  **Storage**: N/A (Stateless UI changes)
  **Testing**: Vitest (Unit tests for formatters)
  **Target Platform**: CLI (Bun Runtime)
  **Project Type**: CLI Application
  **Performance Goals**: <50ms render overhead, instant shutdown
  **Constraints**: Must work in standard POSIX terminals

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- [x] **Modern & Strict Foundation**: Continuing usage of Bun + TS Strict.
- [x] **Functional-First Design**: UI logic will be implemented as pure formatting functions.
- [x] **Explicit Reliability**: Signal handling (SIGINT) will be explicit.
- [x] **Modular Architecture**: Changes restricted to `src/cli/` and `src/commands/`.
- [x] **Minimalist Philosophy**: Using existing libraries (`chalk`, `inquirer`) where possible.

## Project Structure

### Documentation (this feature)

```text
specs/002-enhance-cli-ui/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── cli/
│   ├── output.ts        # UPDATED: Formatters, Colors, Clear screen logic
│   ├── model-ui.ts      # NEW: Model list formatting logic
│   └── repl.ts          # UPDATED: Startup/Shutdown hooks
├── commands/
│   └── model.ts         # UPDATED: Use new ModelUI
└── index.ts             # UPDATED: Signal handling
```

**Structure Decision**: Standard Unicat Modular Architecture

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| None      | N/A        | N/A                                  |
