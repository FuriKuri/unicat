# Implementation Tasks: Welcome Screen

**Feature Branch**: `007-welcome-screen`
**Spec**: [specs/007-welcome-screen/spec.md](../spec.md)
**Plan**: [specs/007-welcome-screen/plan.md](../plan.md)

## Phase 1: Setup

_Goal: Prepare the project structure and shared types._

- [ ] T001 Define `SessionHistoryItem` and `WelcomeScreenOptions` interfaces in `src/types.ts`
- [ ] T002 [P] Create `src/cli/logo.ts` and export the ASCII cat logo constant `SPIKE_LOGO`

## Phase 2: User Story 1 - View Welcome Screen

_Goal: Implement the visual welcome screen with context info (Priority P1)._

- [ ] T003 [US1] Create `src/cli/welcome.ts` with `renderWelcomeScreen` function skeleton
- [ ] T004 [US1] Implement pure rendering logic in `renderWelcomeScreen` (Logo, Header, Context) using `chalk`
- [ ] T005 [P] [US1] Implement `userName` detection with `os.userInfo()` and fallback in `src/cli/welcome.ts`
- [ ] T006 [US1] Integrate `renderWelcomeScreen` into `src/cli/repl.ts` (start of loop)
- [ ] T007 [US1] Manually verify welcome screen renders correctly (red title, magenta heart, yellow tips) by running `bun start`

## Phase 3: User Story 2 - Recent Activity

_Goal: Persist and display session history (Priority P2)._

- [ ] T008 [US2] Create `src/chat/persistence.ts` with `loadSessionHistory` and `addToSessionHistory`
- [ ] T009 [US2] Implement history loading from `~/.unicat/history.json` (handle missing file) in `src/chat/persistence.ts`
- [ ] T010 [US2] Implement history saving (append/limit to 50) in `src/chat/persistence.ts`
- [ ] T011 [US2] Create test `tests/chat/persistence.test.ts` to verify file I/O and limit logic
- [ ] T012 [US2] Update `src/cli/welcome.ts` to accept and render `recentActivity` list with `Intl.RelativeTimeFormat`
- [ ] T013 [US2] Update `src/index.ts` (or main entry) to load history on startup and pass to welcome screen
- [ ] T014 [US2] Update `src/index.ts` (or exit handler) to save session context to history on exit

## Phase 4: Polish

_Goal: Ensure quality and edge case handling._

- [ ] T015 Verify long project paths truncate/wrap correctly in welcome screen
- [ ] T016 Run `npm run lint` and fix any style violations

## Dependencies

- **US1 (Visuals)**: Depends on T001 (Types), T002 (Logo)
- **US2 (History)**: Depends on US1 (for rendering location), T001 (Types)
- **Integration**: T006 and T013/T014 tie everything together

## Implementation Strategy

1.  **MVP (US1)**: First get the visual screen rendering with static/mock data. This satisfies the P1 requirement immediately.
2.  **Persistence (US2)**: Add the history layer and connect it. This adds the P2 continuity value.
3.  **Polish**: Final check on edge cases and linting.

## Parallel Execution Examples

- **US1**: `src/cli/logo.ts` (T002) and `src/cli/welcome.ts` logic (T004) can be built in parallel.
- **US2**: Persistence logic (T008-T010) is independent of UI rendering updates (T012) until integration.
