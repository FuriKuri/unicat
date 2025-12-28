# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (Bun)
**Primary Dependencies**: [e.g., Zod, LLM SDKs or NEEDS CLARIFICATION]
**Storage**: [if applicable, e.g., SQLite, JSON files or N/A]
**Testing**: Vitest
**Target Platform**: CLI (Bun Runtime)
**Project Type**: CLI Application
**Performance Goals**: [domain-specific, e.g., <100ms startup, low latency streaming or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: This structure reflects the mandatory Unicat architecture.
  Expand within these directories as needed for the feature.
-->

```text
src/
├── cli/       # UI layer, Input/Output, Main Loop
├── commands/  # Slash command definitions and handlers
├── llm/       # LLM abstraction layer (Provider pattern)
├── tools/     # Tool use implementations
├── chat/      # Chat state and history management
├── config/    # Configuration (Zod schemas)
└── utils/     # Shared utility functions
```

**Structure Decision**: Standard Unicat Modular Architecture


## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
