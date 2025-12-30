import chalk from 'chalk';
import os from 'os';
import path from 'path';
import type { WelcomeScreenOptions } from '../types';
import { SPIKE_LOGO } from './logo';

/**
 * Renders the welcome screen to the console.
 * @param options - Configuration for the welcome screen
 */
export function renderWelcomeScreen(options: WelcomeScreenOptions): void {
  // Clear screen logic might be needed, but usually handled by caller or clear command
  // For now, just print new lines if needed, or assume clean slate.

  // 1. Logo (Removed per refined spec)
  // console.log(SPIKE_LOGO);

  // 2. Header: Unicat v{version}
  const headerLine = `─ Unicat v${options.version} `.padEnd(80, '─');
  console.log(chalk.red(headerLine));

  // 3. Greeting: Welcome back {userName}!
  console.log(`  Welcome back ${options.userName}!`);

  // 4. Logo repeated? Wait, spec says:
  /*
  ─ Unicat v1.0.0 ──────────────────────────────────────────────────────────────
  Welcome back {userName}!
  ∧,,,∧
  ( ̳• · • ̳)
  /    づ♡  v{version}
  {model}
  {projectPath}
  */

  // Actually, re-reading the spec layout:
  // The layout shows the Logo BELOW the greeting, next to version?
  // Let's look closely at the spec layout:
  /*
  ─ Unicat v1.0.0 ──────────────────────────────────────────────────────────────
    Welcome back {userName}!
  ∧,,,∧
  ( ̳• · • ̳)
  /    づ♡  v{version}
  {model}
  {projectPath}
  */

  // It seems the "Unicat v1.0.0" header is first.
  // Then "Welcome back..."
  // Then the Logo again? Or is the first logo in spec just showing WHAT the logo is?
  // Spec says:
  // ## Logo
  // [ASCII]
  // ## Welcome Screen Layout
  // [Header]
  // [Greeting]
  // [Logo] v{version}

  // So the logo is printed AFTER the greeting.
  // And to the right of the logo is "v{version}"

  // Let's strictly follow the layout.

  // 1. Header (Already printed above, but let's adjust color)
  // Spec: "Titel rot" (Title red)
  // "Unicat v1.0.0" is the title? Or the whole line? Let's make the text red.

  // 2. Greeting

  // 3. Logo + Version
  // The logo has 3 lines.
  // Line 1: ∧,,,∧
  // Line 2: ( ̳• · • ̳)
  // Line 3: /    づ♡  v{version}

  const logoLines = SPIKE_LOGO.trim().split('\n');

  // We need to print the logo lines.
  // The last line has "v{version}" appended.
  // Also spec says: "Herz magenta" (Heart magenta).
  // The heart is in the logo: "♡". We should colorize it.

  const colorizeLogo = (line: string) => {
    return line.replace('♡', chalk.magenta('♡'));
  };

  logoLines.forEach((line, index) => {
    let outputLine = colorizeLogo(line);
    if (index === logoLines.length - 1) {
      outputLine += `  v${options.version}`;
    }
    console.log(outputLine);
  });

  // 4. Model (dimmed)
  // Removed model name from header per refined spec
  // console.log(chalk.dim(options.model));

  // 5. Project Path (dimmed)
  // Truncate path if too long (e.g., keep last 3 parts)
  let displayPath = options.projectPath;
  if (displayPath.length > 50) {
    const parts = displayPath.split(path.sep);
    if (parts.length > 3) {
      displayPath = '...' + path.sep + parts.slice(-3).join(path.sep);
    }
  }
  // Add "current folder: " prefix per refined spec
  console.log(chalk.dim(`current folder: ${displayPath}`));

  // 6. Tips (yellow)
  console.log(chalk.yellow('Tips for getting started'));
  console.log('Type /help for available commands');
  console.log('Type /model to switch LLM models');

  // 7. Recent activity
  console.log('Recent activity');
  if (!options.recentActivity || options.recentActivity.length === 0) {
    console.log('No recent activity');
  } else {
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const now = Date.now();

    options.recentActivity.forEach((item) => {
      const diffMs = item.timestamp - now;
      const diffSeconds = Math.round(diffMs / 1000);
      const diffMinutes = Math.round(diffSeconds / 60);
      const diffHours = Math.round(diffMinutes / 60);
      const diffDays = Math.round(diffHours / 24);

      let timeString = '';
      if (Math.abs(diffSeconds) < 60)
        timeString = rtf.format(diffSeconds, 'second');
      else if (Math.abs(diffMinutes) < 60)
        timeString = rtf.format(diffMinutes, 'minute');
      else if (Math.abs(diffHours) < 24)
        timeString = rtf.format(diffHours, 'hour');
      else timeString = rtf.format(diffDays, 'day');

      const previewText = item.preview ? ` - ${item.preview}` : '';
      console.log(`${timeString} - ${item.modelId}${previewText}`);
    });
  }

  // 8. Footer line
  console.log(chalk.dim('─'.repeat(80)));
  console.log(); // Empty line before prompt
}

/**
 * Detects the current user name from the OS.
 */
export function detectUserName(): string {
  try {
    const userInfo = os.userInfo();
    return userInfo.username || 'User';
  } catch (error) {
    return 'User';
  }
}
