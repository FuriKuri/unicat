# unicat Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-12-28

## Active Technologies
- In-memory (Session history only) (001-llm-chat-cli)
- TypeScript (Bun) + `ora` (for spinner), `chalk` (for styling) (005-fun-loading-fix-prompt)
- N/A (In-memory configuration) (005-fun-loading-fix-prompt)
- TypeScript (Bun) + `zod` (validation), built-in `fs` (persistence) (006-persist-last-model)
- JSON file (e.g., `~/.unicat/preferences.json`) (006-persist-last-model)
- TypeScript (Bun) + `chalk` (for styling, replacing requested `picocolors` to match existing deps), `os` (for user info). (007-welcome-screen)
- JSON file at `~/.unicat/history.json` for session history. (007-welcome-screen)
- TypeScript (Bun) + `chalk` (existing). (008-refine-welcome-screen)
- JSON file at `~/.unicat/history.json` (existing). (008-refine-welcome-screen)

- TypeScript (Bun) (001-llm-chat-cli)

## Project Structure

```text
src/
tests/
```

## Commands

npm test && npm run lint

## Code Style

TypeScript (Bun): Follow standard conventions

## Recent Changes
- 008-refine-welcome-screen: Added TypeScript (Bun) + `chalk` (existing).
- 007-welcome-screen: Added TypeScript (Bun) + `chalk` (for styling, replacing requested `picocolors` to match existing deps), `os` (for user info).
- 006-persist-last-model: Added TypeScript (Bun) + `zod` (validation), built-in `fs` (persistence)


<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
