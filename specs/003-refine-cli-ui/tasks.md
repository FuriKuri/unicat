# Tasks: CLI UI Refinements

**Feature Branch**: `003-refine-cli-ui`
**Status**: Completed

## Phase 1: Setup

**Goal**: Prepare for refinement work.

- [x] T001 Verify project state and dependencies (`chalk`, `@inquirer/prompts`)

## Phase 2: User Story 1 - Refined Model List

**Goal**: Simplify the model selection UI to be text-only and minimalist.
**Independent Test**: Run `/model` -> Verify no emojis/pipes, inline metadata style.

- [x] T002 [US1] Update `toModelUI` in `src/cli/model-ui.ts` to implement new format logic
- [x] T003 [US1] Update `formatModelTable` (or replace it) in `src/cli/model-ui.ts` to remove emojis/pipes
- [x] T004 [US1] Update `handleModelCommand` in `src/commands/model.ts` to use new formatting

## Phase 3: User Story 2 - Fix Shutdown Reliability

**Goal**: Ensure `Ctrl+C` exits immediately from prompts.
**Independent Test**: Open prompt -> Ctrl+C -> Immediate exit.

- [x] T005 [US2] Create a wrapper helper `safeInput` for `@inquirer` prompts in `src/cli/input.ts`
- [x] T006 [US2] Update `getUserInput` to use `safeInput` logic (try/catch ExitPromptError)
- [x] T007 [US2] Update `handleModelCommand` to use `safeInput` logic for the select prompt
- [x] T008 [US2] Verify `streamChat` loop handles SIGINT correctly (or ensure global handler isn't blocked)

## Phase 4: Polish

**Goal**: Final verification.

- [ ] T009 Verify manual test scenarios from `spec.md` (Formatting & Shutdown)

## Dependencies

- Phase 1 -> Phase 2 & 3
- Phase 4 depends on all previous

## Parallel Execution Examples

- **US1 & US2**: Completely independent code paths (`model-ui.ts` vs `input.ts`), can be run in parallel.

## Implementation Strategy

- **Critical Fix**: Prioritize US2 (Shutdown) as it's a bug fix.
- **Refinement**: Then apply US1 (UI Polish).
