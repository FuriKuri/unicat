# Implementation Plan: Refine Welcome Screen

**Branch**: `008-refine-welcome-screen` | **Date**: Tue Dec 30 2025 | **Spec**: [specs/008-refine-welcome-screen/spec.md](spec.md)
**Input**: Feature specification from `/specs/008-refine-welcome-screen/spec.md`

## Summary

Refine the welcome screen UI to remove the double logo, hide the model name in the header, and add a "current folder" label. Additionally, update session history persistence to capture and display a text preview (15 chars) of the first user message in the "Recent activity" list.

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**: `chalk` (existing).
**Storage**: JSON file at `~/.unicat/history.json` (existing).
**Testing**: Vitest for persistence logic updates, visual verification for UI.
**Target Platform**: CLI (Bun Runtime)
**Project Type**: CLI Application
**Performance Goals**: N/A (UI refinement)
**Constraints**: Keep existing color scheme.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- **Modern & Strict Foundation**: Checked.
- **Functional-First Design**: Checked.
- **Explicit Reliability**: Checked.
- **Modular Architecture**: UI updates in `src/cli`, persistence updates in `src/chat`. Checked.
- **Minimalist Philosophy (YAGNI)**: No new deps. Checked.

## Project Structure

### Documentation (this feature)

```text
specs/008-refine-welcome-screen/
├── plan.md              # This file
├── research.md          # Technology choices
├── data-model.md        # Updated schema
├── quickstart.md        # Verification steps
├── contracts/           # Internal contracts
│   └── ui-api.md
└── tasks.md             # Implementation tasks
```

### Source Code (repository root)

```text
src/
├── cli/
│   └── welcome.ts       # Update render logic (FR-001, FR-002, FR-003)
├── chat/
│   └── persistence.ts   # Update to save preview (FR-004)
├── types.ts             # Update SessionHistoryItem interface
└── index.ts             # Update exit handler to capture preview
```

**Structure Decision**: Standard Unicat Modular Architecture.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| (None)    |            |                                      |
