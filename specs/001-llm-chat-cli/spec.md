# Feature Specification: LLM Chat CLI

**Feature Branch**: `001-llm-chat-cli`
**Created**: 2025-12-28
**Status**: Draft
**Input**: User description: "Entwickle 'llm-chat-cli'..."

## Clarifications

### Session 2025-12-28
- Q: How should the application handle history when the token limit is approached? → A: **Truncate oldest messages**. Automatically drop the oldest user/assistant pairs when near the limit.
- Q: Should we invest in Markdown rendering or stick to raw text? → A: **Render Markdown (Formatted)**. Use a library (e.g., `marked-terminal`) to render colors, bold, lists, and code blocks.
- Q: Is the system prompt hardcoded, user-configurable, or both? → A: **Configurable via Command**. Add a `/system` command to change it runtime.
- Q: How should we filter or display the model list in the interactive `/model` selector? → A: **Show all models in a scrollable list**. Populate the selector with the full list of available models, relying on the UI component's scrolling capabilities.
- Q: Should the application track and display the estimated cost of the session? → A: **Per-Response Cost**. Show estimated cost summary (tokens + $) after every assistant response.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Basic Chat Interaction (Priority: P1)

As a user, I want to chat with an LLM in my terminal so that I can get answers quickly without leaving the CLI.

**Why this priority**: Core functionality of the application.

**Independent Test**:
1. Run `llm-chat-cli`.
2. Type "Hello".
3. Verify streaming response appears.
4. Type "What did I just say?".
5. Verify response references "Hello" (context retention).
6. Press `Ctrl+C`.
7. Verify application exits gracefully.

**Acceptance Scenarios**:

1. **Given** valid API key, **When** app starts, **Then** show welcome screen and prompt.
2. **Given** user input "Why is the sky blue?", **When** submitted, **Then** display streaming response from default model.
3. **Given** a conversation history, **When** sending a follow-up, **Then** previous context is included in the request.
4. **Given** the context window limit is reached, **When** sending a new message, **Then** the oldest messages are truncated to fit within the limit.
5. **Given** an assistant response is complete, **Then** display a summary line showing token usage and estimated cost.

---

### User Story 2 - Slash Commands (Priority: P2)

As a user, I want to control the session using commands (clear, help, exit) to manage my workflow.

**Why this priority**: Essential for usability and session management.

**Independent Test**:
1. Start app.
2. Type `/help` -> verify list of commands.
3. Type some chat messages.
4. Type `/clear` -> verify history is empty (ask "What did I say?").
5. Type `/exit` -> verify app closes.

**Acceptance Scenarios**:

1. **Given** active session, **When** user types `/help`, **Then** display list of commands (`/model`, `/clear`, `/exit`, etc.).
2. **Given** active session with history, **When** user types `/clear`, **Then** session history is reset.
3. **Given** active session, **When** user types `/exit` (or `/quit`, `/q`), **Then** application terminates.
4. **Given** active session, **When** user types `/system [prompt]`, **Then** update the system prompt for the current session.

---

### User Story 3 - Model Management (Priority: P2)

As a user, I want to switch between different LLMs so that I can compare models or use cheaper/better ones.

**Why this priority**: Key differentiator and requirement for cost/performance management.

**Independent Test**:
1. Start app.
2. Type `/model` (no args).
3. Verify list of models is fetched from OpenRouter and displayed.
4. Select a different model.
5. Verify UI shows new model name.
6. Chat and verify response comes from new model (if distinguishable, or check logs).
7. Type `/model anthropic/claude-3-opus`.
8. Verify model switches immediately.

**Acceptance Scenarios**:

1. **Given** user types `/model`, **When** no argument provided, **Then** fetch models from API and show interactive selection.
2. **Given** user types `/model [id]`, **When** valid ID provided, **Then** switch current session model to `[id]`.
3. **Given** model list display, **When** viewing models, **Then** show Name, Price (per 1M tokens), and Context Length.
4. **Given** app configuration, **When** `DEFAULT_MODEL` env var is set, **Then** use that model on startup.
5. **Given** the model list is loaded, **Then** all available models are displayed in a scrollable list.

---

### Edge Cases

- **Network Failure**: Handling timeouts or connection errors during OpenRouter API calls (show error message, don't crash).
- **Invalid API Key**: Detecting 401 errors and prompting user to check `OPENROUTER_API_KEY`.
- **Invalid Command**: Typing `/unknown` should show a friendly error or help suggestion.
- **Empty Model List**: Handling API failure when fetching models (fallback or retry).
- **Rate Limiting**: Handling 429 errors from OpenRouter.
- **Context Limit Exceeded**: Handling cases where the history grows too large (addressed by truncation).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide an interactive terminal REPL (Read-Eval-Print Loop).
- **FR-002**: System MUST stream LLM responses to the console (displaying tokens as they arrive).
- **FR-003**: System MUST maintain message history for the duration of the session.
- **FR-004**: System MUST intercept lines starting with `/` as commands.
- **FR-005**: System MUST integrate with OpenRouter API for chat completions and model listing.
- **FR-006**: System MUST read `OPENROUTER_API_KEY` from environment variables.
- **FR-007**: System MUST support configuring a default model via `DEFAULT_MODEL` environment variable.
- **FR-008**: System MUST display a welcome screen (ASCII art/Box) on startup.
- **FR-009**: System MUST display the currently active model in the UI.
- **FR-010**: System MUST show a loading spinner during API requests (before first token).
- **FR-011**: System MUST support specific slash commands: `/help`, `/model`, `/clear`, `/exit`.
- **FR-012**: System MUST truncate the oldest messages in history when the context window limit of the active model is reached, preserving the system prompt (if any) and the most recent messages.
- **FR-013**: System MUST render Markdown formatting in assistant responses (bold, italics, code blocks) using terminal-compatible styles.
- **FR-014**: System MUST support a `/system` slash command to view or update the active system prompt.
- **FR-015**: System MUST display all available models in the interactive selector, utilizing a scrollable UI component.
- **FR-016**: System MUST calculate and display the estimated cost and token usage summary after each assistant response.

### Key Entities

- **Session**: State container for `messages` (history), `currentModel`, and `status`.
- **Model**: Represents an LLM provider option. Attributes: `id`, `name`, `pricing` (prompt/completion), `contextLength`.
- **Message**: Standard chat object. Attributes: `role` (user/assistant/system), `content`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: **Latency**: Application displays first token of response immediately upon receipt from API (perceived latency limited only by network/API).
- **SC-002**: **Reliability**: History retention is 100% accurate within a session (until `/clear` or exit).
- **SC-003**: **Usability**: Model switching (interactive or direct) updates the active model state 100% of the time.
- **SC-004**: **Stability**: Application handles `Ctrl+C` and `/exit` commands without hanging or printing stack traces.
