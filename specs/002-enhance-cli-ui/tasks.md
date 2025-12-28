# Tasks: CLI UI Enhancements

**Feature Branch**: `002-enhance-cli-ui`
**Status**: Completed

## Phase 1: Setup

**Goal**: Initialize dependencies and prepare module structure.

- [x] T001 Install `chalk` dependency (already in package.json but verify)
- [x] T002 Update `src/cli/output.ts` exports to support new formatting functions

## Phase 2: Foundational

**Goal**: Establish core UI utilities for terminal manipulation and formatting.

- [x] T003 [P] Implement `clearScreen` utility using ANSI codes in `src/cli/output.ts`
- [x] T004 [P] Implement `formatSystemMessage` utility (italics/color) in `src/cli/output.ts`
- [x] T005 [P] Implement `ModelUI` type transformation logic in `src/cli/model-ui.ts`
- [x] T006 [P] Implement table column layout logic (padEnd) in `src/cli/model-ui.ts`

## Phase 3: User Story 1 - Clean Startup & Exit

**Goal**: Ensure application takes over screen and exits cleanly.
**Independent Test**: Run app -> Screen Clears. Press Ctrl+C -> App exits with goodbye.

- [x] T007 [US1] Integrate `clearScreen` into startup sequence in `src/cli/repl.ts`
- [x] T008 [US1] Implement SIGINT handler for graceful shutdown in `src/index.ts`
- [x] T009 [US1] Add goodbye message to shutdown handler in `src/index.ts`

## Phase 4: User Story 2 - Enhanced Message Formatting

**Goal**: Improve chat readability with model prefixes and distinct system messages.
**Independent Test**: Chat with bot -> See "Model: Response". Run /help -> See italic system msg.

- [x] T010 [US2] Update `printAssistantPrefix` to use inline format `[model]: ` in `src/cli/output.ts`
- [x] T011 [US2] Update `printSystemMessage` to use new formatting style in `src/cli/output.ts`
- [x] T012 [US2] Verify History Retention logic (no code change needed, just verify) in `src/chat/history.ts`

## Phase 5: User Story 3 - Rich Model Selection UI

**Goal**: Display visual, columnar model list with emojis.
**Independent Test**: Run `/model` -> See 3-column table with emojis.

- [x] T013 [US3] Update `handleModelCommand` to use `ModelUI` formatter in `src/commands/model.ts`
- [x] T014 [US3] Implement interactive list prompt with formatted choices in `src/commands/model.ts`
- [x] T015 [US3] Add fallback handling for missing pricing/context data in `src/cli/model-ui.ts`

## Phase 6: Polish

**Goal**: Final cleanup and edge case handling.

- [x] T016 Verify terminal color support degradation (graceful fallback)
- [x] T017 Verify rapid Ctrl+C handling (idempotent exit)

## Dependencies

- Phase 1 & 2 -> Phase 3, 4, 5 (Parallelizable)
- Phase 3, 4, 5 are largely independent
- Phase 6 depends on all previous phases

## Parallel Execution Examples

- **UI Utils**: `src/cli/output.ts` (T003/T004) and `src/cli/model-ui.ts` (T005/T006) are independent.
- **Features**: Shutdown logic (US1) and Model List (US3) touch different files.

## Implementation Strategy

- **MVP**: Complete Phase 2 (Foundational) + Phase 3 (Startup/Exit) to fix the "application feel".
- **Incremental**: Add message formatting (US2) next.
- **Final**: Add the rich model list (US3) as it requires the most complex formatting logic.
