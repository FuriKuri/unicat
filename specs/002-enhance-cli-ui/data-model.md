# Data Model: CLI UI Enhancements

## Core Entities

### ModelUI

A presentation-layer transformation of the `Model` entity, optimized for CLI display.

- **displayName**: `string` - Formatted name (potentially truncated or aliased).
- **contextDisplay**: `string` - Formatted context length (e.g., "128k").
- **priceDisplay**: `string` - Formatted price string (e.g., "$5.00 / $15.00").
- **raw**: `Model` - Reference to the original model object for selection logic.

## Configuration

No new persisted configuration.

- **Terminal State**: Transient state handled via ANSI codes.
