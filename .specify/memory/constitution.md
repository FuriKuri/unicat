<!--
SYNC IMPACT REPORT
Version: 0.0.0 -> 1.0.0
Type: MAJOR (Initial Ratification)

Added Principles:
- Modern & Strict Foundation: TypeScript (Strict) + Bun
- Functional-First Design: Functional paradigm preferred
- Explicit Reliability: Result types, no silent errors
- Modular Architecture: Separation of concerns (CLI, LLM, etc.)
- Minimalist Philosophy: YAGNI, no over-abstraction

Modified Sections:
- All sections populated from template defaults.

Pending Actions:
- None.
-->
# Unicat Constitution

## Core Principles

### I. Modern & Strict Foundation
The project is built on **Bun** and **TypeScript** with strict typing enabled (`strict: true`).
- **No `any`**: Explicit types are mandatory.
- **Bun-Native**: Leverage Bun's built-in tooling (test runner, package manager, bundler) where possible.
- **Type Safety**: The compiler is the first line of defense; allow it to work by avoiding type assertions (`as ...`) unless absolutely necessary.

### II. Functional-First Design
Favor **functional programming patterns** over object-oriented hierarchies.
- **Functions > Classes**: Use standalone functions for logic.
- **Data > Objects**: Use interfaces/types for data structures, not classes with methods.
- **Exceptions**: Classes are permitted ONLY for structural providers (e.g., `LLMProvider`) or where dependency injection significantly benefits from state encapsulation.

### III. Explicit Reliability
Error handling must be **explicit** and **predictable**.
- **Result Types**: Prefer returning `Result<T, E>` (or similar patterns) over throwing errors for expected failure modes.
- **No Silent Failures**: All errors must be handled or explicitly bubbled up.
- **Crash Early**: For unrecoverable state (invariants violated), crash immediately and visibly rather than limping along.

### IV. Modular Architecture
Maintain a strict **separation of concerns** with clearly defined boundaries.
- **CLI Layer (`src/cli`)**: Handles UI, Input/Output, and the Main Loop. No business logic.
- **Commands (`src/commands`)**: Slash-commands (e.g., `/help`, `/model`) are isolated units.
- **LLM Layer (`src/llm`)**: Abstracted via Provider Pattern. The app should not know which model is running.
- **State (`src/chat`)**: Chat history and state management are isolated from execution logic.

### V. Minimalist Philosophy (YAGNI)
**You Ain't Gonna Need It**. Do not build for hypothetical future use cases.
- **No Speculative Abstraction**: Abstract only when duplication actually occurs (Rule of Three), not before.
- **Keep It Simple**: The simplest implementation that satisfies the current requirements is the correct one.
- **Dependencies**: Minimize external dependencies; prefer Bun's standard library.

## Development Standards

### Testing & Quality
- **Unit Tests**: Powered by **Vitest**. Business logic must be unit tested.
- **Style**: Enforced by **ESLint** and **Prettier**. Zero-tolerance for lint warnings in committed code.
- **CI/CD**: Tests and Linter must pass before merge.

### Directory Structure
Adhere strictly to the defined project layout:
- `src/cli/` - UI/IO
- `src/commands/` - Slash command handlers
- `src/llm/` - LLM Provider abstractions
- `src/tools/` - Tool implementations
- `src/chat/` - State/History
- `src/config/` - Zod-based configuration
- `src/utils/` - Shared helpers

## Governance

### Amendments
This constitution is the supreme definition of the project's technical direction.
- **Changes**: Must be proposed via PR and ratified by the core maintainer.
- **Versioning**: Follows Semantic Versioning. Major changes to principles require a Major version bump.

### Compliance
- **Code Reviews**: Must explicitly reference these principles when requesting changes.
- **New Features**: Must demonstrate alignment with YAGNI and Modular Architecture before approval.

**Version**: 1.0.0 | **Ratified**: 2025-12-28 | **Last Amended**: 2025-12-28
