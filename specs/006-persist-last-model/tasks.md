# Implementation Tasks: Persist Model Selection & Display

**Branch**: `006-persist-last-model` | **Feature**: Persist Model Selection & Display
**Spec**: [specs/006-persist-last-model/spec.md](spec.md)

## Implementation Strategy

We will implement this feature in two phases corresponding to the two user stories.

1.  **Phase 3 (User Story 1)**: Implement persistence. This involves creating the preference management logic in `src/config/preferences.ts` and hooking it up to `repl.ts` and `model.ts`.
2.  **Phase 4 (User Story 2)**: Implement the UI change. This involves updating `src/cli/input.ts` to accept and display the current model name in the prompt.

## Phase 1: Setup

_Prepare the codebase for changes._

- [x] T001 Create specs directory structure (already done) in specs/006-persist-last-model

## Phase 2: Foundational

_Blocking prerequisites._

- [x] T002 Create `UserPreferences` type and schema in src/config/preferences.ts
- [x] T003 Implement `loadPreferences` with error handling in src/config/preferences.ts
- [x] T004 Implement `savePreferences` with file writing logic in src/config/preferences.ts
- [x] T005 [P] Create `UserPreferences` tests (load/save/defaults) in tests/config/preferences.test.ts

## Phase 3: User Story 1 - Persist Last Used Model

_Goal: Restore the last used model on startup and save on change._
_Independent Test: Start app, change model, exit, restart -> verify model is restored._

- [x] T006 [US1] Update `startRepl` to load preferences on startup in src/cli/repl.ts
- [x] T007 [US1] Update `handleModelCommand` to save preferences on model change in src/commands/model.ts
- [x] T008 [US1] Update `startRepl` to fallback to default config if saved model is invalid in src/cli/repl.ts

## Phase 4: User Story 2 - Show Current Model

_Goal: Display the active model in the prompt._
_Independent Test: Verify prompt changes from `> ` to `(model-name) > `._

- [x] T009 [US2] Update `getUserInput` signature to accept `modelName` in src/cli/input.ts
- [x] T010 [US2] Update `getUserInput` implementation to display formatted prompt in src/cli/input.ts
- [x] T011 [US2] Update `startRepl` call site to pass `session.currentModel` to `getUserInput` in src/cli/repl.ts

## Phase 5: Polish & Cross-Cutting Concerns

_Final verification and cleanup._

- [x] T012 Run manual test: Startup persistence (Quickstart #1)
- [x] T013 Run manual test: Prompt display update (Quickstart #2)
- [x] T014 Run manual test: Corruption resilience (Quickstart #3)

## Dependencies

1.  **T002-T004** (Preferences logic) must complete before **T006** & **T007**.
2.  **T009** (Input signature) must complete before **T010** & **T011**.
3.  Phase 3 and Phase 4 are largely independent and can be parallelized, though `T011` depends on `T009`.

## Parallel Execution Examples

- **Developer A**: Works on **Phase 3** (Persistence) - T002-T008.
- **Developer B**: Works on **Phase 4** (UI) - T009-T011.
