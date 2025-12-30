import fs from 'fs';
import path from 'path';
import os from 'os';
import type { SessionHistoryItem } from '../types';

const CONFIG_DIR = path.join(os.homedir(), '.unicat');
const HISTORY_FILE = path.join(CONFIG_DIR, 'history.json');
const MAX_HISTORY_ITEMS = 50;

/**
 * Loads the session history from disk.
 * @param limit - Max number of items to return. Defaults to 5.
 */
export function loadSessionHistory(limit = 5): SessionHistoryItem[] {
  try {
    if (!fs.existsSync(HISTORY_FILE)) {
      return [];
    }
    const data = fs.readFileSync(HISTORY_FILE, 'utf-8');
    const history = JSON.parse(data) as SessionHistoryItem[];

    // Sort by timestamp descending (newest first)
    history.sort((a, b) => b.timestamp - a.timestamp);

    return history.slice(0, limit);
  } catch (error) {
    // Fail silently on read errors, return empty history
    return [];
  }
}

/**
 * Appends a new session to the history file.
 * @param item - The session to add
 */
export function addToSessionHistory(item: SessionHistoryItem): void {
  try {
    if (!fs.existsSync(CONFIG_DIR)) {
      fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }

    let history: SessionHistoryItem[] = [];
    if (fs.existsSync(HISTORY_FILE)) {
      try {
        const data = fs.readFileSync(HISTORY_FILE, 'utf-8');
        history = JSON.parse(data);
      } catch (e) {
        // If file is corrupt, start fresh
        history = [];
      }
    }

    // Add new item
    history.push(item);

    // Sort by timestamp descending
    history.sort((a, b) => b.timestamp - a.timestamp);

    // Keep only the last N items (MAX_HISTORY_ITEMS)
    if (history.length > MAX_HISTORY_ITEMS) {
      history = history.slice(0, MAX_HISTORY_ITEMS);
    }

    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf-8');
  } catch (error) {
    // Fail silently on write errors
    console.error('Failed to save session history:', error);
  }
}
