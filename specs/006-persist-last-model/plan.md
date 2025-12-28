# Implementation Plan: Persist Model Selection & Display

**Branch**: `006-persist-last-model` | **Date**: Sun Dec 28 2025 | **Spec**: [specs/006-persist-last-model/spec.md](spec.md)
**Input**: Feature specification from `/specs/006-persist-last-model/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This feature adds persistence for the user's selected LLM model so it remains selected across CLI restarts. It also enhances the UI to display the currently active model as a prefix in the input prompt (e.g., `(gpt-4o) >`).

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**: `zod` (validation), built-in `fs` (persistence)
**Storage**: JSON file (e.g., `~/.unicat/preferences.json`)
**Testing**: Vitest
**Target Platform**: CLI (Bun Runtime)
**Project Type**: CLI Application
**Performance Goals**: <50ms overhead on startup
**Constraints**: Must handle missing/corrupt config file gracefully.
**Scale/Scope**: Small configuration file, minimal logic.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- **Modern & Strict Foundation**: Yes, strict TS + Bun.
- **Functional-First Design**: Persistence logic will be functional (read/write preferences).
- **Explicit Reliability**: Graceful fallbacks for FS errors.
- **Modular Architecture**: Persistence logic in `src/config/preferences.ts` (new), UI changes in `src/cli`.
- **Minimalist Philosophy**: Simple JSON file, no database.

## Project Structure

### Documentation (this feature)

```text
specs/006-persist-last-model/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (Internal API)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── cli/
│   ├── input.ts       # Update prompt display
│   └── repl.ts        # Integrate persistence on startup/exit
├── commands/
│   └── model.ts       # Update persistence on change
├── config/
│   └── preferences.ts # New file: Handle reading/writing user prefs
└── utils/
    └── paths.ts       # (Optional) Helper for config directory
```

**Structure Decision**: Standard Unicat Modular Architecture

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| N/A       |            |                                      |
