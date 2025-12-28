# Quickstart: Testing Fun Loading & System Prompt

## Prerequisites

- Ensure you have the latest code.
- `bun install`

## 1. Test Fun Loading Messages

1.  Run the app: `bun start` (or `npm start`).
2.  Type a message (e.g., "Hello").
3.  **Observe**: Instead of "Thinking...", you should see a humorous message (e.g., "Goblins searching for tokens...").
4.  **Wait**: If the response takes >3 seconds, verify the message changes to a different one.

## 2. Test System Prompt

1.  Start the app: `bun start`.
2.  Set a distinct system prompt: `/system You are a pirate. Always say Arrr.`
3.  Send a message: "Who are you?"
4.  **Verify**: The response starts with "Arrr" or uses pirate speak.
5.  Clear system prompt: `/system clear` (or empty string if supported, verify `/system` command usage).
6.  Send a message: "Who are you?"
7.  **Verify**: Response is normal standard assistant behavior.

## 3. Test Loading Message Randomness

1.  Send multiple messages.
2.  Verify different loading messages appear across different turns.
