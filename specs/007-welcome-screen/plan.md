# Implementation Plan: Welcome Screen

**Branch**: `007-welcome-screen` | **Date**: Tue Dec 30 2025 | **Spec**: [specs/007-welcome-screen/spec.md](spec.md)
**Input**: Feature specification from `/specs/007-welcome-screen/spec.md`

## Summary

Implement a branded welcome screen displayed on CLI startup. This includes an ASCII cat logo, user greeting, context info (model, path), and a list of recent session activity. Session history will be persisted to a local JSON file to populate the activity feed.

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**: `chalk` (for styling, replacing requested `picocolors` to match existing deps), `os` (for user info).
**Storage**: JSON file at `~/.unicat/history.json` for session history.
**Testing**: Vitest for logic (history loading/saving), visual verification for UI.
**Target Platform**: CLI (Bun Runtime)
**Project Type**: CLI Application
**Performance Goals**: Render < 200ms.
**Constraints**: Must match ASCII art and color scheme exactly.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- **Modern & Strict Foundation**: Uses TypeScript/Bun. Checked.
- **Functional-First Design**: UI rendering will be a pure function. History persistence will be functional helpers. Checked.
- **Explicit Reliability**: File I/O for history will handle errors gracefully (fallback to empty list). Checked.
- **Modular Architecture**: UI logic in `src/cli/`, data logic in `src/chat/` (or `src/config` if purely storage, but it's chat metadata). Checked.
  - _Deviation_: Spec requested `src/ui/logo.ts`. Constitution defines `src/cli/` as the UI layer. **Decision**: Implement in `src/cli/logo.ts` and `src/cli/welcome.ts` to adhere to Constitution.
- **Minimalist Philosophy (YAGNI)**: Using existing `chalk` instead of adding `picocolors`. Using simple JSON for history. Checked.

## Project Structure

### Documentation (this feature)

```text
specs/007-welcome-screen/
├── plan.md              # This file
├── research.md          # Technology choices and rationale
├── data-model.md        # Session history schema
├── quickstart.md        # Verification steps
├── contracts/           # Internal function signatures
│   └── ui-api.md
└── tasks.md             # Implementation tasks
```

### Source Code (repository root)

```text
src/
├── cli/
│   ├── logo.ts          # ASCII Logo constant (New)
│   ├── welcome.ts       # Welcome screen rendering logic (New)
│   └── repl.ts          # Update to call welcome screen on start (Modify)
├── chat/
│   ├── history.ts       # Existing chat history logic
│   └── persistence.ts   # Session history loading/saving (New)
├── types.ts             # Update with new interfaces (Modify)
└── index.ts             # Main entry point updates (Modify)
```

**Structure Decision**: Standard Unicat Modular Architecture. Placing UI components in `src/cli` to align with architectural standards.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| (None)    |            |                                      |
