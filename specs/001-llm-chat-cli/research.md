# Research: LLM Chat CLI

**Feature**: `001-llm-chat-cli`
**Date**: 2025-12-28

## Key Decisions

### 1. HTTP Client & Streaming
**Decision**: Use native `fetch` API (Bun).
**Rationale**: Optimized, standard `ReadableStream` support for SSE.

### 2. REPL & Input Handling
**Decision**: `@inquirer/prompts`.
**Rationale**: Type-safe, modern, supports list filtering for models.

### 3. Markdown Rendering
**Decision**: `marked` + `marked-terminal`.
**Rationale**: 
- `marked` is the standard parser.
- `marked-terminal` provides console-friendly rendering (colors, indentation).
- Supported by the Node/Bun ecosystem.

### 4. Cost Tracking
**Decision**: Use OpenRouter's pricing API + Token Counting / Usage API.
**Rationale**:
- `GET /models` returns pricing per model.
- Streaming responses (with `stream_options: { include_usage: true }`) typically return exact usage in the final chunk.
- Fallback: Approximate token count (chars / 4) if API usage is missing, but prefer API data.

## OpenRouter API Specs

### Models Endpoint
- **URL**: `GET https://openrouter.ai/api/v1/models`
- **Returns**: JSON list including `pricing` object (prompt/completion rates).

### Chat Endpoint
- **URL**: `POST https://openrouter.ai/api/v1/chat/completions`
- **Headers**: `X-Title: llm-chat-cli` required.
- **Body**: `stream: true`, `stream_options: { include_usage: true }` (to request explicit usage data).

## Unknowns Resolved

- **Bun Streaming**: Validated `for await` reader pattern.
- **Markdown**: Confirmed library choice.
