# Feature Specification: Persist Model Selection & Display

**Feature Branch**: `006-persist-last-model`
**Created**: Sun Dec 28 2025
**Status**: Draft
**Input**: User description: "wenn ich starte will ich das modell asugewählt haben, was ich als letztes benutzt habe. zudem will ich auch sehen, welches modell ich gerade nutze"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Persist Last Used Model (Priority: P1)

As a user, I want the CLI to remember the model I used in my last session, so that I don't have to select it again every time I start the tool.

**Why this priority**: Saves user time and frustration by automating a repetitive setup task.

**Independent Test**: Can be tested by starting the app, changing the model, exiting, and restarting to verify the model remains selected.

**Acceptance Scenarios**:

1. **Given** I have just started the app for the first time, **When** no saved model exists, **Then** the default configured model is selected.
2. **Given** I am using the app and switch to a different model (e.g., "gpt-4"), **When** I exit the application gracefully, **Then** the model selection is saved.
3. **Given** I have saved a model choice (e.g., "gpt-4"), **When** I start the application again, **Then** "gpt-4" is automatically selected and active.

---

### User Story 2 - Show Current Model (Priority: P2)

As a user, I want to clearly see which model is currently active, so that I know what I'm working with (maybe in the prompt or a status bar).

**Why this priority**: Provides essential context to the user to avoid confusion about which model is generating responses.

**Independent Test**: Can be tested by observing the CLI interface after startup and after model switching.

**Acceptance Scenarios**:

1. **Given** the application has started, **When** the prompt is displayed, **Then** the current model name is visible in the UI (e.g., in the prompt prefix or header).
2. **Given** I switch to a new model, **When** the switch is confirmed, **Then** the visible model indicator updates to the new model name immediately.

### Edge Cases

- **What happens if the saved model is no longer available/valid?**: The system should gracefully fall back to the default model and optionally notify the user.
- **What happens if the save file is corrupted?**: The system should ignore the corrupted file and use the default model.
- **What happens if I have never run the app?**: The default model is used, and a save file is created upon first exit or model change.

## Clarifications

### Session 2025-12-28

- Q: How should the current model be displayed in the UI? → A: **Prompt Prefix** - Show model name before the input cursor: `(model-name) >`

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST persist the currently selected model ID to local storage whenever it is changed or upon application exit.
- **FR-002**: System MUST attempt to load the persisted model ID during the application startup sequence.
- **FR-003**: System MUST validate the loaded model ID; if invalid or missing, it MUST revert to the default model defined in configuration.
- **FR-004**: System MUST display the currently active model name in the CLI user interface (e.g., as part of the input prompt or a persistent header).
- **FR-005**: System MUST update the displayed model name immediately when the user changes the model via command.
- **FR-006**: The model name display MUST be implemented as a prefix to the user input prompt (e.g., `(gpt-4o) >`).

### Key Entities

- **UserPreferences**: A locally stored configuration entity containing the `lastUsedModelId`.
- **ModelID**: Unique identifier for the LLM model.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 100% of restart cycles (start -> change model -> exit -> start) successfully restore the user's last choice.
- **SC-002**: The current model name is visible on the screen 100% of the time while the user is typing a prompt.
- **SC-003**: If a saved model is invalid (simulated), the app starts successfully with the default model (0 crashes).
