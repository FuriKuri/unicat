# Implementation Plan: Creative Loading Messages & System Prompt Fix

**Branch**: `005-fun-loading-fix-prompt` | **Date**: Sun Dec 28 2025 | **Spec**: [specs/005-fun-loading-fix-prompt/spec.md](spec.md)
**Input**: Feature specification from `/specs/005-fun-loading-fix-prompt/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This feature replaces the static "Thinking..." loading indicator with a rotating set of humorous, crypto/goblin-themed messages to improve user engagement. It also fixes a critical bug where the user-configured system prompt was not being sent to the LLM API.

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**: `ora` (for spinner), `chalk` (for styling)
**Storage**: N/A (In-memory configuration)
**Testing**: Vitest
**Target Platform**: CLI (Bun Runtime)
**Project Type**: CLI Application
**Performance Goals**: Low overhead for message cycling (interval ~3s)
**Constraints**: Must not interfere with the main thread/event loop significantly.
**Scale/Scope**: ~10-20 humorous messages, minimal code changes.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- **Modern & Strict Foundation**: Yes, using Bun/TS.
- **Functional-First Design**: Logic will be encapsulated in functions.
- **Explicit Reliability**: Types will be used for message handling.
- **Modular Architecture**: UI logic in `src/cli`, LLM logic remains in `src/llm`.
- **Minimalist Philosophy**: No new dependencies, simple implementation.

## Project Structure

### Documentation (this feature)

```text
specs/005-fun-loading-fix-prompt/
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
│   ├── output.ts      # Update spinner logic here
│   └── repl.ts        # Update streamChat call to include system prompt
├── llm/
│   └── openrouter.ts  # (Optional) Verify message handling
└── chat/
    └── session.ts     # System prompt is already stored here
```

**Structure Decision**: Standard Unicat Modular Architecture

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| N/A       |            |                                      |
