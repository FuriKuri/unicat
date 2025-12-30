# Quickstart: Refine Welcome Screen

To verify the Refine Welcome Screen feature:

1.  **Build/Run**:

    ```bash
    bun start
    ```

    _Expectation_:
    - The ASCII cat logo should appear ONLY ONCE (with version number).
    - The model name should NOT be visible in the header area.
    - The path should be prefixed with "current folder: ".

2.  **Verify History Preview**:
    - Start the CLI, type "Hello world this is a long message", then exit (`/exit`).
    - Run `bun start` again.
      _Expectation_:
    - In "Recent activity", you should see something like: "Just now - Hello world thi..." (truncated at 15 chars).

3.  **Verify Newline Truncation**:
    - Start CLI, type a multiline message (if supported) or "Line 1\nLine 2", then exit.
    - Run `bun start`.
      _Expectation_:
    - Preview should show "Line 1..." (truncated at newline).
