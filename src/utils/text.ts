/**
 * Truncates a preview string to 15 characters or at the first newline.
 * If truncated by length, appends "...".
 * If truncated by newline, appends "...".
 *
 * @param text - The text to truncate
 * @returns The truncated preview string
 */
export function truncatePreview(text: string): string {
  if (!text) return '';

  // Check for newline first
  const newlineIndex = text.indexOf('\n');
  if (newlineIndex !== -1) {
    // If newline is within the first 15 chars, cut there
    if (newlineIndex <= 15) {
      return text.substring(0, newlineIndex) + '...';
    }
    // If newline is after 15 chars, let the length check handle it below
  }

  if (text.length <= 15) {
    return text;
  }

  return text.substring(0, 15) + '...';
}
