# Implementation Tasks: Creative Loading Messages & System Prompt Fix

**Branch**: `005-fun-loading-fix-prompt` | **Feature**: Creative Loading Messages & System Prompt Fix
**Spec**: [specs/005-fun-loading-fix-prompt/spec.md](spec.md)

## Implementation Strategy

We will implement this feature in two main phases, corresponding to the two user stories.

1.  **Phase 3 (User Story 1)**: Implement the dynamic loading messages. This involves creating a message list and updating the spinner logic in `src/cli/output.ts`.
2.  **Phase 4 (User Story 2)**: Fix the system prompt injection. This involves modifying the `repl.ts` loop to correctly prepend the system prompt message before calling `streamChat`.

This approach keeps the visual changes separate from the logic fix, allowing for easier testing and verification of each part.

## Phase 1: Setup

_Prepare the codebase for changes._

- [x] T001 Create specs directory structure (already done by previous commands, but verifying) in specs/005-fun-loading-fix-prompt

## Phase 2: Foundational

_Blocking prerequisites._

- [x] T002 Create loading messages utility file in src/utils/loading-messages.ts

## Phase 3: User Story 1 - Fun Loading Messages

_Goal: Replace "fetching models" with rotating humorous messages._
_Independent Test: Run the CLI, send a message, and observe the loading text changing every ~3 seconds._

- [x] T003 [US1] Define list of humorous loading messages in src/utils/loading-messages.ts
- [x] T004 [US1] Export function to get random loading message in src/utils/loading-messages.ts
- [x] T005 [US1] Update spinner initialization to use random message in src/cli/output.ts
- [x] T006 [US1] Implement `startFunSpinner` with setInterval logic for rotation in src/cli/output.ts
- [x] T007 [US1] Implement `stopSpinner` to clear interval and stop spinner in src/cli/output.ts
- [x] T008 [US1] Update `repl.ts` to use `startFunSpinner` instead of `spinner.start` in src/cli/repl.ts
- [x] T009 [US1] Update `model.ts` to use `startFunSpinner` (or standard spinner) in src/commands/model.ts

## Phase 4: User Story 2 - Reliable System Prompt

_Goal: Ensure user-configured system prompt is sent to the LLM._
_Independent Test: Set a system prompt (e.g., "You are a pirate") and verify the response style._

- [x] T010 [US2] Modify `startRepl` loop to check for `session.systemPrompt` in src/cli/repl.ts
- [x] T011 [US2] Construct message array with system prompt (if present) prepended in src/cli/repl.ts
- [x] T012 [US2] Pass constructed message array to `streamChat` in src/cli/repl.ts
- [x] T013 [US2] Verify `session.systemPrompt` is correctly undefined when cleared in src/chat/session.ts

## Phase 5: Polish & Cross-Cutting Concerns

_Final verification and cleanup._

- [x] T014 Run full manual test suite (Quickstart guide)
- [x] T015 Ensure no "Fetching models" text remains in chat loop in src/cli/repl.ts

## Dependencies

1.  **T002** (Create utility file) must complete before **T003**.
2.  **T004** must complete before **T005**.
3.  **T006** & **T007** (Spinner logic) must complete before **T008** (Integration).
4.  **T010**-**T012** (System prompt logic) are independent of Phase 3, but best done after UI changes to separate concerns.

## Parallel Execution Examples

- **Developer A**: Works on **Phase 3** (Loading Messages) - T002 through T009.
- **Developer B**: Works on **Phase 4** (System Prompt) - T010 through T012. These files overlap in `repl.ts`, but the changes are in different parts of the file (UI call vs. data preparation), so merge conflicts should be minimal if coordinated.
