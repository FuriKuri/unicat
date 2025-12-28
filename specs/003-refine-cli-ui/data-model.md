# Data Model: CLI UI Refinements

## Core Entities

### ModelUI

Updated presentation logic.

- **format**: `string` -> `Name (Context, Price)`
- **style**:
  - Name: Default/Cyan
  - Metadata: Dim + Italic
  - Price: Distinguish Input/Output (e.g., "$0.5/in $1.5/out")

## Configuration

No new persisted configuration.
