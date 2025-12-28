# Quickstart: LLM Chat CLI

## Prerequisites
- **Bun**: v1.0.0 or higher (`curl -fsSL https://bun.sh/install | bash`)
- **OpenRouter API Key**: Get one at [openrouter.ai](https://openrouter.ai/)

## Setup

1. **Clone & Install**:
   ```bash
   git clone <repo>
   cd unicat
   bun install
   ```

2. **Environment**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `OPENROUTER_API_KEY`.

3. **Run Development Mode**:
   ```bash
   bun run src/index.ts
   # OR if a script is defined
   bun dev
   ```

## Development Workflow

- **Linting**: `bun run lint` (ESLint)
- **Testing**: `bun test` (Vitest)
- **Formatting**: `bun run format` (Prettier)

## Usage

- Type your message and press Enter.
- Use `/help` to see commands.
- Use `/model` to switch models.
- Use `/exit` or `Ctrl+C` to quit.
