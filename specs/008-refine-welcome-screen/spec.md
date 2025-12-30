# Feature Specification: Refine Welcome Screen

**Feature Branch**: `008-refine-welcome-screen`
**Created**: Tue Dec 30 2025
**Status**: Draft
**Input**: User description: "beim start kommt zweimal das ascii icon mit der katze. nur die zweite soll kommen. Zudem soll dort das modell nicht angezeigt werden. Und beim folder soll davor current folder stehen. bei den letzten aktivitäten soll auch die ersten 15 zeichen der nachricht zu sehen sein"

## Clarifications

### Session 2025-12-30

- Q: How should messages exceeding 15 characters be handled? → A: Truncate + Ellipsis (e.g., "First 15 chars...").
- Q: How should newlines in the preview message be handled? → A: Truncate at first newline (e.g., "Line 1...").

## User Scenarios & Testing

### User Story 1 - Refine Visual Layout (Priority: P1)

As a user, I want the welcome screen to be cleaner (single logo, no model name) and more descriptive ("current folder"), so that the information is easier to digest.

**Why this priority**: Corrects visual defects and improves readability.

**Independent Test**: Start the CLI and verify the visual output against the new requirements.

**Acceptance Scenarios**:

1. **Given** the CLI is started, **When** the welcome screen renders, **Then** the ASCII cat logo appears ONLY once (the one with the version number).
2. **Given** the CLI is started, **When** the welcome screen renders, **Then** the model name is NOT displayed in the header context.
3. **Given** the CLI is started, **When** the welcome screen renders, **Then** the project path is prefixed with the label "current folder: ".

### User Story 2 - Enhance Recent Activity Context (Priority: P2)

As a user, I want to see a preview of what I discussed in recent sessions, so that I can better identify them.

**Why this priority**: Adds significant usability to the history list.

**Independent Test**: Start the CLI with history; verify entries show the first 15 characters of the first user message (or summary).

**Acceptance Scenarios**:

1. **Given** a session history entry exists, **When** the welcome screen renders, **Then** the entry displays the relative time AND the first 15 characters of the session's first message (or title).
2. **Given** a new session is created, **When** the session ends, **Then** the session context (including the message preview) is saved to history.

### Edge Cases

- What happens if a session has no messages? (Should fallback to "Empty session" or model name).
- What happens if the message is shorter than 15 characters? (Display full message).
- What happens if the message contains newlines? (Replace with spaces or truncate).

## Requirements

### Functional Requirements

- **FR-001**: The system MUST render the ASCII cat logo exactly once (removing the standalone first instance).
- **FR-002**: The system MUST NOT display the current model name in the welcome screen header.
- **FR-003**: The system MUST prefix the displayed project path with the text "current folder: ".
- **FR-004**: The system MUST capture the first 15 characters of the first user message (or a session summary) when saving session history.
  - If longer than 15 chars, append "...".
  - If content contains newlines, truncate at the first newline.
- **FR-005**: The system MUST display this message preview alongside the timestamp in the "Recent activity" list.

### Key Entities

- **SessionHistoryItem**: Updated to include `preview: string` (or similar field).

## Success Criteria

### Measurable Outcomes

- **SC-001**: Visual verification confirms only one cat logo is present.
- **SC-002**: Visual verification confirms "current folder: " prefix is present.
- **SC-003**: 100% of history items with messages display a content preview.
