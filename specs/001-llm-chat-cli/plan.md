# Implementation Plan: LLM Chat CLI

**Branch**: `001-llm-chat-cli` | **Date**: 2025-12-28 | **Spec**: [specs/001-llm-chat-cli/spec.md](../spec.md)
**Input**: Feature specification from `/specs/001-llm-chat-cli/spec.md`

## Summary

Implement a terminal-based LLM chat client using Bun and TypeScript. The application will feature an interactive REPL loop, streaming responses with Markdown rendering, model management, cost tracking, and slash commands. It adheres to a functional-first, modular architecture.

## Technical Context

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**: 
- `zod` (Configuration & Validation)
- `dotenv` (Environment Variables)
- `chalk` (Terminal Styling)
- `ora` (Loading Spinners)
- `@inquirer/prompts` (Interactive Input)
- `marked` + `marked-terminal` (Markdown Rendering)
**Storage**: In-memory (Session history only)
**Testing**: Vitest
**Target Platform**: CLI (Bun Runtime)
**Project Type**: CLI Application
**Performance Goals**: Immediate token display, sub-100ms UI responsiveness.
**Constraints**: 
- Strict TypeScript (`noImplicitAny`)
- OpenRouter API integration
- Stateless implementation (except runtime session)
- Explicit cost tracking per response

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Modern & Strict Foundation**: Using Bun + TS Strict.
- [x] **Functional-First Design**: Architecture relies on pure functions for logic.
- [x] **Explicit Reliability**: Error handling will use explicit return types.
- [x] **Modular Architecture**: Adopts strict `src/{cli,commands,llm,chat}` separation.
- [x] **Minimalist Philosophy**: No database, standard fetch API.

## Project Structure

### Documentation (this feature)

```text
specs/001-llm-chat-cli/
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
├── cli/       # REPL, Input, Output (Markdown/Chalk)
├── commands/  # Slash command handlers
├── llm/       # OpenRouter client, Streaming, Cost Calc
├── tools/     # (Empty for now)
├── chat/      # Session state
├── config/    # Env/Zod
└── utils/     # Stream decoding, formatting
```

**Structure Decision**: Standard Unicat Modular Architecture

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None      | N/A        | N/A                                 |
