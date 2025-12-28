# Feature Specification: CLI UI Refinements

**Feature Branch**: `003-refine-cli-ui`
**Created**: 2025-12-28
**Status**: Draft
**Input**: User description: "in der modelliste, statt emojis doch nur text aber kurz mit ctx und $ und infos in oder out. kein | aber dafür diese info in einer anderen Farbe und kursiv wie das system prompt. und crtl+c zum beenden geht immer noch nicht."

## Clarifications

### Session 2025-12-28

- Q: How should the model metadata be formatted to replace the columns/pipes? → A: **Inline Parenthetical**. Use a compact format like `Model Name (128k context, $0.50/$1.50)` where the metadata part is styled in dim/italics.
- Q: How aggressive should the Ctrl+C shutdown be? → A: **Graceful with Goodbye**. Attempt a clean teardown (stopping streams/prompts) and display a "Goodbye" message before exiting, but ensure it actually exits (force if necessary after timeout).

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Refined Model List (Priority: P1)

As a user, I want a minimalist, text-only model selection list where metadata is visually distinct so that I can read it quickly without emoji clutter or vertical pipes.

**Why this priority**: Corrects the previous implementation to match user preference for a cleaner UI.

**Independent Test**:

1. Run `/model`.
2. Verify list items do **not** contain emojis or `|` characters.
3. Verify metadata (context, price) is present but styled (color/italic) differently from the model name.
4. Verify pricing shows input/output distinction.

**Acceptance Scenarios**:

1. **Given** the model list, **When** displayed, **Then** emojis (🤖, 🧠, 💰) are absent.
2. **Given** a model entry, **Then** metadata is formatted in italics and a secondary color (e.g., gray/dim).
3. **Given** the pricing info, **Then** it explicitly labels or orders input vs output costs (e.g., "$0.50/in $1.50/out").
4. **Given** the list layout, **Then** the vertical pipe separator `|` is removed.

---

### User Story 2 - Fix Shutdown Reliability (Priority: P1)

As a user, I want `Ctrl+C` to reliably exit the application immediately, even during interactive prompts or streaming, so that I don't get stuck.

**Why this priority**: Critical usability bug fix.

**Independent Test**:

1. Start the app.
2. Open the `/model` selection prompt.
3. Press `Ctrl+C`.
4. Verify app exits immediately.
5. Start chat stream.
6. Press `Ctrl+C`.
7. Verify app exits immediately.

**Acceptance Scenarios**:

1. **Given** the application is waiting for input (inquirer prompt), **When** `Ctrl+C` is pressed, **Then** the process terminates immediately.
2. **Given** the application is streaming a response, **When** `Ctrl+C` is pressed, **Then** the process terminates immediately.

### Edge Cases

- **Missing Metadata**: If pricing or context info is missing, the formatter should display a placeholder (e.g., "-") instead of breaking the layout.
- **Inquirer Interference**: If the input library traps SIGINT, the global handler must override it or the input component must be configured to pass the signal.
- **Color Support**: If the terminal doesn't support dim/italics, the metadata should still be separated by spaces to remain readable.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The Model Selection UI MUST NOT use emojis.
- **FR-002**: The Model Selection UI MUST NOT use vertical pipe separators (`|`).
- **FR-003**: The Model Selection UI MUST display metadata (Context, Price) using the system message style (Italic + Dim/Secondary Color).
- **FR-004**: The Model Selection UI MUST display pricing with clear Input/Output distinction (e.g., order or label).
- **FR-005**: The system MUST reliably handle `SIGINT` (Ctrl+C) to force exit the process, even when third-party libraries (like Inquirer) are active.

### Key Entities

- **ModelUI**: Updated formatting logic to remove emoji/borders and apply new styles.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: **Aesthetic Compliance**: 100% of model list entries follow the text-only, italic-metadata style guidelines.
- **SC-002**: **Reliability**: `Ctrl+C` successfully terminates the application from ANY state (prompt, stream, idle) in 10/10 trials.
