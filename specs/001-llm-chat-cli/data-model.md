# Data Model: LLM Chat CLI

## Core Entities

### Session
Represents the active state of the application.
- **history**: `Message[]` - The conversation log.
- **currentModel**: `string` - ID of the currently selected LLM.
- **systemPrompt**: `string` (optional) - Active system prompt override.
- **status**: `'idle' | 'loading' | 'streaming'` - UI state tracker.
- **totalCost**: `number` - Cumulative session cost (USD).

### Message
Standard chat message format.
- **role**: `'user' | 'assistant' | 'system'`
- **content**: `string`
- **usage**: `object` (optional)
  - **prompt_tokens**: `number`
  - **completion_tokens**: `number`
  - **cost**: `number` (USD estimate for this message)

### Model
Represents an available LLM from OpenRouter.
- **id**: `string`
- **name**: `string`
- **pricing**:
  - **prompt**: `string` (Cost per 1M tokens)
  - **completion**: `string` (Cost per 1M tokens)
- **contextLength**: `number`

## Config
Environment configuration (validated by Zod).
- **OPENROUTER_API_KEY**: `string`
- **DEFAULT_MODEL**: `string` (defaults to `anthropic/claude-3.5-sonnet`)
- **SYSTEM_PROMPT**: `string` (optional default system prompt)
