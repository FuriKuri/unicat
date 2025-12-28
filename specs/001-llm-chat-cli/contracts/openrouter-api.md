# OpenRouter API Contract

**Base URL**: `https://openrouter.ai/api/v1`

## 1. List Models

**Endpoint**: `GET /models`

**Response**:
```json
{
  "data": [
    {
      "id": "anthropic/claude-3-opus",
      "name": "Claude 3 Opus",
      "pricing": {
        "prompt": "15.00",
        "completion": "75.00"
      },
      "context_length": 200000
    }
  ]
}
```

## 2. Chat Completions (Streaming)

**Endpoint**: `POST /chat/completions`

**Request**:
```json
{
  "model": "anthropic/claude-3-opus",
  "messages": [
    { "role": "user", "content": "Hello!" }
  ],
  "stream": true,
  "stream_options": { "include_usage": true }
}
```

**Response (Server-Sent Events)**:
```text
data: {"id":"...","choices":[{"delta":{"content":"Hello"}}]}

data: {"id":"...","choices":[{"delta":{"content":"!"}}]}

data: {"id":"...","usage":{"prompt_tokens":10,"completion_tokens":5,"total_tokens":15}}

data: [DONE]
```
