// This functionality is currently embedded in openrouter.ts for simplicity of the generator loop.
// If reusable logic is needed later, we can extract the SSE parsing logic here.
// For now, this file is a placeholder to satisfy the task requirement or can export a helper if refactored.

export function parseSSEChunk(chunk: string): string[] {
    const lines = chunk.split('\n');
    return lines
        .map(line => line.trim())
        .filter(line => line.startsWith('data: ') && line !== 'data: [DONE]')
        .map(line => line.slice(6));
}
