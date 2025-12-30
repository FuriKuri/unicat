# Research: Welcome Screen

**Decision**: Use `chalk` instead of `picocolors`.
**Rationale**: `chalk` is already a dependency in `package.json` (v5.6.2, which is ESM compatible). Adding `picocolors` would be redundant and violate the "Minimalist Philosophy (YAGNI)" principle of the constitution (minimize external dependencies). The spec requirements asked for `picocolors`, but using the existing `chalk` library is the correct architectural decision to avoid dependency bloat.
**Alternatives Considered**:

- **Add `picocolors`**: Rejected to avoid redundancy.
- **Use plain ANSI codes**: Rejected for maintainability and readability, though `chalk` is effectively a wrapper for this.

**Decision**: Use `os.userInfo()` for username detection.
**Rationale**: It's a standard Node.js/Bun API and provides the necessary information without external dependencies. Fallback to "User" handles cases where it might fail (though rare in CLI context).
**Alternatives Considered**:

- **`process.env.USER`**: Less reliable across platforms (Windows uses `USERNAME`). `os.userInfo()` abstracts this.

**Decision**: Store session history in `~/.unicat/history.json`.
**Rationale**: Keeps history separate from preferences (`~/.unicat/preferences.json`), allowing for different scaling or cleanup strategies (e.g., history might grow larger or need rotation).
**Alternatives Considered**:

- **Merge into `preferences.json`**: Rejected. Preferences are usually small key-value pairs. History is list data that grows. Separation of concerns.

**Decision**: Create `src/ui/logo.ts` and `src/ui/welcome.ts`?
**Rationale**: The spec mentions `src/ui/logo.ts`. Currently `src/cli/` exists, but `src/ui/` does not. The constitution defines `src/cli/` as the UI layer. Creating a top-level `src/ui/` might violate the directory structure standard which lists `src/cli/`.
**Amendment**: I will put `logo.ts` in `src/cli/logo.ts` (or `src/cli/ui/logo.ts` if I want a subfolder, but flat is better).
_Wait_, spec explicitly requested `src/ui/logo.ts` in "Technical Constraints".
_Constitution says_: "Adhere strictly to the defined project layout: `src/cli/` - UI/IO".
_Conflict Resolution_: I should probably stick to `src/cli/` to honor the constitution, as it is "supreme definition". However, `src/ui/` was a direct user request.
_Compromise_: I will place it in `src/cli/logo.ts` and `src/cli/welcome.ts` to respect the Constitution's defined architecture ("src/cli/ - UI/IO"). I will note this deviation from the spec in the plan, justifying it with the Constitution.

**Decision**: Use `Intl.RelativeTimeFormat` for relative time.
**Rationale**: Native JS API, no need for `moment` or `date-fns`. Fits "Minimalist Philosophy".
