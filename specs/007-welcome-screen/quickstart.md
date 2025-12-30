# Quickstart: Welcome Screen

To verify the Welcome Screen feature:

1.  **Build/Run**:

    ```bash
    bun start
    ```

    _Expectation_: You should see the ASCII cat logo, "Welcome back [YourName]!", and the current model/path info.

2.  **Verify History (First Run)**:
    _Expectation_: The "Recent activity" section should say "No recent activity" (if this is the first run with this feature).

3.  **Generate Activity**:
    - Run a query or just exit the CLI.
    - Run `bun start` again.
      _Expectation_: You should now see an entry in "Recent activity" like "Just now" or "1 minute ago".

4.  **Verify Visuals**:
    - Title "Unicat v..." should be **Red**.
    - The Heart "♡" should be **Magenta**.
    - Model/Path should be **Dimmed**.
    - Tips should be **Yellow**.
