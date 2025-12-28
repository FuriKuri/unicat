# Quickstart: CLI UI Enhancements

## Prerequisites

- **Bun**: v1.0.0+
- **Terminal**: Modern terminal emulator supporting ANSI colors/cursor codes (VS Code, iTerm2, Windows Terminal, GNOME Terminal).

## Setup

(Standard project setup applies)

1. **Install Dependencies**:

   ```bash
   bun install
   ```

2. **Run Development**:
   ```bash
   bun dev
   ```

## Usage Verification

### 1. Startup & Clear Screen

- Run `bun start`.
- **Verify**: The terminal history is wiped, and the "Welcome" message appears at the top.

### 2. Chat Formatting

- Send a message: "Hello".
- **Verify**: Assistant response starts with `[model-name]: ...` (inline).
- **Verify**: Footer shows cost summary (existing behavior).

### 3. Model Selection

- Type `/model`.
- **Verify**: List is displayed with columns (Name, Context, Price).
- **Verify**: Emojis are present (🤖, 🧠, 💰).

### 4. Shutdown

- Press `Ctrl+C`.
- **Verify**: App exits immediately with a goodbye message.
