# Implementation Plan: CLI UI Refinements

**Branch**: `003-refine-cli-ui` | **Date**: 2025-12-28 | **Spec**: [specs/003-refine-cli-ui/spec.md](../spec.md)
**Input**: Feature specification from `/specs/003-refine-cli-ui/spec.md`

## Summary

Refine the CLI User Interface by simplifying the model selection list (removing emojis and pipes, using inline metadata) and fixing the critical shutdown reliability issue where `Ctrl+C` does not exit immediately.

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**:

- `chalk` (Terminal styling - existing)
- `@inquirer/prompts` (Input handling - existing)
- **NEEDS CLARIFICATION**: How to intercept `SIGINT` when `inquirer` prompts are active?
  **Storage**: N/A
  **Testing**: Vitest
  **Target Platform**: CLI (Bun Runtime)
  **Project Type**: CLI Application
  **Performance Goals**: Instant exit on `Ctrl+C` (<100ms)
  **Constraints**: Must work in standard POSIX terminals

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- [x] **Modern & Strict Foundation**: Continuing usage of Bun + TS Strict.
- [x] **Functional-First Design**: UI logic remains functional (pure formatters).
- [x] **Explicit Reliability**: Addressing the `Ctrl+C` reliability issue directly.
- [x] **Modular Architecture**: Changes restricted to `src/cli/`, `src/commands/`, and `src/index.ts`.
- [x] **Minimalist Philosophy**: Removing visual clutter (emojis, pipes) aligns with minimalism.

## Project Structure

### Documentation (this feature)

```text
specs/003-refine-cli-ui/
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
│   ├── model-ui.ts      # UPDATED: Format logic (remove emojis/pipes)
│   └── output.ts        # UPDATED: Formatters
├── commands/
│   └── model.ts         # UPDATED: Use new format
└── index.ts             # UPDATED: Aggressive signal handling
```

**Structure Decision**: Standard Unicat Modular Architecture

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| None      | N/A        | N/A                                  |
