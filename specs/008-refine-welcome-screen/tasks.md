# Implementation Tasks: Refine Welcome Screen

**Feature Branch**: `008-refine-welcome-screen`
**Spec**: [specs/008-refine-welcome-screen/spec.md](../spec.md)
**Plan**: [specs/008-refine-welcome-screen/plan.md](../plan.md)

## Phase 1: Setup

_Goal: Update shared types for the new preview field._

- [ ] T001 Update `SessionHistoryItem` interface in `src/types.ts` to include optional `preview` field

## Phase 2: User Story 1 - Refine Visual Layout

_Goal: Clean up the welcome screen UI (Priority P1)._

- [ ] T002 [US1] Update `renderWelcomeScreen` in `src/cli/welcome.ts` to remove the first logo instance
- [ ] T003 [US1] Update `renderWelcomeScreen` in `src/cli/welcome.ts` to remove model name from header context
- [ ] T004 [US1] Update `renderWelcomeScreen` in `src/cli/welcome.ts` to prefix path with "current folder: "
- [ ] T005 [US1] Manually verify layout changes by running `bun start`

## Phase 3: User Story 2 - Recent Activity Preview

_Goal: Capture and display message previews (Priority P2)._

- [ ] T006 [US2] Update `src/index.ts` (exit handler) to capture first 15 chars of first user message
- [ ] T007 [US2] Update `src/commands/exit.ts` (exit handler) to capture first 15 chars of first user message
- [ ] T008 [US2] Implement helper function `truncatePreview(text: string): string` in `src/utils/text.ts` (create if needed) or `src/cli/welcome.ts` to handle 15 char limit and newlines
- [ ] T009 [US2] Update `src/cli/welcome.ts` to display the `preview` field in the Recent Activity list
- [ ] T010 [US2] Update `tests/chat/persistence.test.ts` to verify `preview` field persistence (if not already covered by generic object test)

## Phase 4: Polish

_Goal: Ensure quality and edge case handling._

- [ ] T011 Verify empty/short message handling for previews
- [ ] T012 Run `npm run lint` and fix any style violations

## Dependencies

- **US1**: T001 (Types)
- **US2**: T001 (Types)

## Implementation Strategy

1.  **Types**: Start with T001 to unblock other tasks.
2.  **Visuals**: T002-T004 can be done quickly to fix the "double logo" bug.
3.  **Persistence**: T006-T009 add the new data capturing logic.

## Parallel Execution Examples

- **US1 & US2**: Visual cleanup (Phase 2) and Persistence updates (Phase 3) can be done in parallel once T001 is complete.
