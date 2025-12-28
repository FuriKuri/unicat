# Feature Specification: Creative Loading Messages & System Prompt Fix

**Feature Branch**: `005-fun-loading-fix-prompt`
**Created**: Sun Dec 28 2025
**Status**: Draft
**Input**: User description: "wenn ich eine nachricht abgeschickt habe steht da "fetching models". das passt nicht. lass dir was lustiges einfallen. einen kleinen spruch wie Goblins suchen tokens (auf englisch dann natürlich), oder tausche token gegen crypto. lasse dir da ein paar sachen einfallen. außerdem habe ich das gefühl, dass der system prompt nicht klappt"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Fun Loading Messages (Priority: P1)

As a user, I want to see entertaining status messages while waiting for a response, so that the waiting time feels shorter and the experience is more engaging than seeing a technical "fetching models" text.

**Why this priority**: The user specifically requested this visual change to improve the "personality" of the CLI.

**Independent Test**: Can be fully tested by sending a chat message and observing the status line during the "thinking" phase.

**Acceptance Scenarios**:

1. **Given** the chat session is active, **When** I send a message to the assistant, **Then** the status line displays a humorous text instead of "fetching models".
2. **Given** I send multiple messages in a session, **When** I wait for responses, **Then** the status line text varies randomly from a predefined list.
3. **Given** the loading text is displayed, **When** I read it, **Then** it is in English and references themes like tokens, crypto, or goblins (e.g., "Goblins searching for tokens").
4. **Given** the response takes longer than 3 seconds, **When** I continue waiting, **Then** the status message updates to a new random message every ~3 seconds.

---

### User Story 2 - Reliable System Prompt (Priority: P1)

As a user, I want my configured system prompt to be reliably sent to the LLM, so that the assistant behaves exactly according to the custom persona or constraints I have defined.

**Why this priority**: Core functionality; if the system prompt is ignored, the tool fails to meet user customization needs.

**Independent Test**: Can be tested by setting a distinct system prompt (e.g., "You are a pirate") and verifying the response style.

**Acceptance Scenarios**:

1. **Given** a custom system prompt is configured (e.g., "Speak like a pirate"), **When** I send a message, **Then** the assistant's response adopts the specified persona or constraint (e.g., "Arrr matey").
2. **Given** no custom system prompt is set, **When** I send a message, **Then** the assistant behaves according to the default baseline behavior (no system message sent).

### Edge Cases

- **What happens when the system prompt is empty?**: The system should omit the system prompt message from the API call or send a minimal default if required by the API.
- **What happens when the loading message list is exhausted?**: Since the selection is random with replacement (or cyclic), it should just pick another one. It should never show "undefined" or an empty string.

## Clarifications

### Session 2025-12-28

- Q: How should the loading message behave during long waits? → A: Cycle through different messages every few seconds (e.g., 3s) to keep it dynamic.
- Q: What if no system prompt is configured? → A: Send no system message (omit it from the payload).

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The system MUST replace the static "fetching models" loading indicator text with a random selection from a predefined list of humorous messages.
- **FR-002**: The list of loading messages MUST be in English and include phrases related to tokens, crypto, goblins, and tech humor (e.g., "Goblins searching for tokens", "Trading tokens for crypto", "Mining meaning from bits").
- **FR-003**: The system MUST explicitly include the user-configured system prompt in the API request payload sent to the LLM provider for every chat completion.
- **FR-004**: The system MUST ensure the system prompt is strictly separated from user messages in the message history array (typically as the first message with role "system").
- **FR-005**: The loading message MUST automatically update to a new random selection every 3 seconds (approximate) while the system is waiting for the LLM response.
- **FR-006**: If the user has NOT defined a system prompt, the system MUST omit the "system" role message from the API request entirely.

### Key Entities

- **LoadingMessage**: A string containing a humorous phrase.
- **SystemPrompt**: A string configuration defining the behavior/persona of the assistant.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: "Fetching models" text is never displayed during the chat generation phase (0 occurrences).
- **SC-002**: Users observe at least 3 different loading messages within 10 chat interactions (verifying randomness).
- **SC-003**: An LLM configured with a constraint-based system prompt (e.g., "Answer with one word") successfully adheres to the constraint in 100% of test attempts.
- **SC-004**: During a simulated 10-second delay, the loading message updates at least 2 times.
