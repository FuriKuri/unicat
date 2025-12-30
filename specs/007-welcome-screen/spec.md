# Feature Specification: Welcome Screen

**Feature Branch**: `007-welcome-screen`
**Created**: Tue Dec 30 2025
**Status**: Draft
**Input**: User description: "Implementiere den Welcome Screen für Unicat CLI..."

## Clarifications

### Session 2025-12-30

- Q: How should "Recent activity" be populated given no current history persistence? → A: Track simple session history (timestamp + model name) in a new local file (e.g., `~/.unicat/history.json`) and show the last few entries.
- Q: How should `userName` be determined? → A: Auto-detect via OS (e.g., `os.userInfo().username`) with a fallback to "User".
- Q: How should timestamps be formatted in the activity list? → A: Relative time (e.g., "2 hours ago", "Yesterday").

## User Scenarios & Testing

### User Story 1 - View Welcome Screen on Startup (Priority: P1)

As a user, I want to see a welcoming and informative screen when I start the CLI, so that I know the context (model, version) and how to get started.

**Why this priority**: It is the first entry point and sets the tone/brand.

**Independent Test**: Run the CLI command; verify the output matches the visual design.

**Acceptance Scenarios**:

1. **Given** the CLI is started, **When** the application initializes, **Then** the welcome screen is displayed with the ASCII cat logo.
2. **Given** the CLI is started, **When** the screen renders, **Then** the user's name (auto-detected from OS), current version, model, and project path are displayed correctly.
3. **Given** the CLI is started, **When** the screen renders, **Then** the output text is colored according to the design (red title, magenta heart, etc.).

### User Story 2 - View Recent Activity (Priority: P2)

As a user, I want to see my recent activity on the welcome screen, so that I can recall what I was doing.

**Why this priority**: Adds continuity to the user experience.

**Independent Test**: Mock recent activity data and verify it renders; mock empty data and verify "No recent activity" renders.

**Acceptance Scenarios**:

1. **Given** previous sessions exist, **When** the welcome screen renders, **Then** a summary of recent activity is shown with relative timestamps (e.g., "2 hours ago").
2. **Given** no previous sessions exist, **When** the welcome screen renders, **Then** the text "No recent activity" is shown.
3. **Given** a session ends, **When** the CLI closes, **Then** the session (timestamp + model) is appended to the history file.

### Edge Cases

- What happens when `userName` cannot be determined? (System should fallback to default "User" or omit).
- What happens when project path is too long? (System should truncate or wrap).
- What happens when recent activity retrieval fails? (System should show "No recent activity" or specific error message).

## Requirements

### Functional Requirements

- **FR-001**: The system MUST render the specified ASCII cat logo (Kawaii-Katze).
- **FR-002**: The system MUST display a header "Unicat v{version}" formatted with a specific layout.
- **FR-003**: The system MUST display a greeting "Welcome back {userName}!".
  - The `userName` MUST be detected from the OS user info.
  - If detection fails, it MUST fallback to "User".
- **FR-004**: The system MUST display context information: current LLM model and project path.
- **FR-005**: The system MUST display "Tips for getting started" including commands `/help` and `/model`.
- **FR-006**: The system MUST display a "Recent activity" section, showing items or "No recent activity".
  - Timestamps MUST be formatted as relative time (e.g., "2 hours ago").
- **FR-007**: The system MUST apply specific colors: Title in red, Heart in magenta, Model/Path dimmed, Tips in yellow.
- **FR-008**: The system MUST persist session summaries (timestamp, model) to a local history file (e.g., `~/.unicat/history.json`) on exit.
- **FR-009**: The system MUST load the last 3-5 sessions from the history file to display under "Recent activity".

### Technical Constraints (from User Input)

- **TC-001**: The logo MUST be exported as a constant named `SPIKE_LOGO`.
- **TC-002**: The implementation MUST reside in or use `src/ui/logo.ts`.
- **TC-003**: A function `renderWelcomeScreen(options)` MUST be implemented accepting `version`, `model`, `projectPath`, and `userName`.
- **TC-004**: Colors MUST be implemented using `picocolors`.

### Key Entities

- **WelcomeScreenOptions**: Object containing `version` (string), `model` (string), `projectPath` (string), `userName` (string).
- **SessionHistoryItem**: Object containing `timestamp` (number/string) and `modelId` (string).
- **SessionHistory**: Array of `SessionHistoryItem`.

## Success Criteria

### Measurable Outcomes

- **SC-001**: The welcome screen renders within 200ms of CLI startup.
- **SC-002**: 100% of the specified UI elements (Logo, Greeting, Version, Model, Path, Tips, Recent Activity) are visible on start.
- **SC-003**: Visual verification confirms colors match the requirements (Red title, Magenta heart, etc.).
- **SC-004**: Recent activity correctly shows previous sessions after a restart.
