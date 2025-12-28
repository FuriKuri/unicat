# Tasks: LLM Chat CLI

**Feature Branch**: `001-llm-chat-cli`
**Status**: Completed

## Phase 1: Setup

**Goal**: Initialize the project environment and dependencies.

- [x] T001 Initialize Bun project and install dependencies (`package.json`)
- [x] T002 Configure TypeScript (`tsconfig.json`)
- [x] T003 Setup Vitest (`vitest.config.ts`)
- [x] T004 Create project directory structure

## Phase 2: Foundational

**Goal**: Establish core utilities, types, and configuration.

- [x] T005 Create shared types interfaces (`src/types.ts`)
- [x] T006 Implement configuration loading with Zod (`src/config/env.ts`)
- [x] T007 Implement logger utility (`src/utils/logger.ts`)
- [x] T008 Implement stream utility (`src/utils/stream.ts`)
- [x] T009 Implement Markdown configuration (`src/utils/markdown.ts`)

## Phase 3: User Story 1 - Basic Chat Interaction

**Goal**: Enable basic chatting with streaming responses and history.
**Independent Test**: Run app, type message, see streaming response, verify context retention.

- [x] T010 [US1] Implement message history and truncation (`src/chat/history.ts`)
- [x] T011 [US1] Implement session state (`src/chat/session.ts`)
- [x] T012 [P] [US1] Test session logic (`tests/chat/session.test.ts`)
- [x] T013 [US1] Implement cost calculation logic (`src/llm/cost.ts`)
- [x] T014 [P] [US1] Test cost logic (`tests/llm/cost.test.ts`)
- [x] T015 [US1] Implement OpenRouter client (`src/llm/openrouter.ts`)
- [x] T016 [US1] Implement output renderer (`src/cli/output.ts`)
- [x] T017 [US1] Implement input handler (`src/cli/input.ts`)
- [x] T018 [US1] Implement REPL loop (`src/cli/repl.ts`)
- [x] T019 [US1] Create entry point (`src/index.ts`)

## Phase 4: User Story 2 - Slash Commands

**Goal**: Control session with `/help`, `/clear`, `/exit`, `/system`.
**Independent Test**: Start app, run `/help`, `/clear` history, and `/exit`.

- [x] T020 [US2] Implement command parser (`src/commands/parser.ts`)
- [x] T021 [P] [US2] Test command parser (`tests/commands/parser.test.ts`)
- [x] T022 [US2] Implement Help command (`src/commands/help.ts`)
- [x] T023 [US2] Implement Clear command (`src/commands/clear.ts`)
- [x] T024 [US2] Implement Exit command (`src/commands/exit.ts`)
- [x] T025 [US2] Implement System command (`src/commands/system.ts`)
- [x] T026 [P] [US2] Test System command (`tests/commands/system.test.ts`)
- [x] T027 [US2] Implement Command Dispatcher (`src/commands/dispatcher.ts`)
- [x] T028 [US2] Integrate Dispatcher into REPL (`src/cli/repl.ts`)

## Phase 5: User Story 3 - Model Management

**Goal**: Switch models via `/model` and track costs.
**Independent Test**: Run `/model`, select new model, verify switch and cost tracking.

- [x] T029 [US3] Update OpenRouter client for models (`src/llm/openrouter.ts`)
- [x] T030 [US3] Implement Model command (`src/commands/model.ts`)
- [x] T031 [US3] Implement cost display component (`src/cli/cost-display.ts`)
- [x] T032 [US3] Integrate cost display into REPL (`src/cli/repl.ts`)

## Phase 6: Polish

**Goal**: Final cleanup and edge case handling.

- [x] T033 Implement graceful shutdown (`src/index.ts`)
- [x] T034 Verify manual test scenarios (`spec.md`)

## Dependencies

- Phase 1 & 2 -> Phase 3 (US1) -> Phase 4 (US2) -> Phase 5 (US3)
- Phase 6 depends on all previous phases

## Parallel Execution Examples

- **US1**: `src/chat/history.ts` (T010) and `src/llm/cost.ts` (T013) can be built in parallel.
- **US2**: `src/commands/parser.ts` (T020) and command implementations (T022-T025) are largely independent.
- **Testing**: Test files (marked with [P]) can be written alongside their implementations.

## Implementation Strategy

- **MVP**: Complete through Phase 3 (US1) to have a working chat client.
- **Incremental**: Add commands (US2) and model switching (US3) as enhancements.
