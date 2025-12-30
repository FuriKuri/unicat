import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
  type Mock,
} from 'vitest';
import fs from 'fs';
import path from 'path';
import os from 'os';
import {
  loadSessionHistory,
  addToSessionHistory,
} from '../../src/chat/persistence';
import type { SessionHistoryItem } from '../../src/types';

// Mock fs and os modules
vi.mock('fs', async () => ({
  default: {
    existsSync: vi.fn(),
    readFileSync: vi.fn(),
    writeFileSync: vi.fn(),
    mkdirSync: vi.fn(),
  },
}));
vi.mock('os', async () => ({
  default: {
    homedir: vi.fn(),
  },
}));

describe('Session History Persistence', () => {
  const mockConfigDir = '/mock/config';
  const mockHistoryFile = path.join(mockConfigDir, 'history.json');

  beforeEach(() => {
    vi.clearAllMocks();
    (os.homedir as unknown as Mock).mockReturnValue('/mock');
  });

  describe('loadSessionHistory', () => {
    it('should return empty array if file does not exist', () => {
      (fs.existsSync as unknown as Mock).mockReturnValue(false);
      const history = loadSessionHistory();
      expect(history).toEqual([]);
    });

    it('should return parsed history if file exists', () => {
      const mockData: SessionHistoryItem[] = [
        { timestamp: 1000, modelId: 'model-a', preview: 'preview' },
      ];
      (fs.existsSync as unknown as Mock).mockReturnValue(true);
      (fs.readFileSync as unknown as Mock).mockReturnValue(
        JSON.stringify(mockData)
      );

      const history = loadSessionHistory();
      expect(history).toEqual(mockData);
    });

    it('should return limit items sorted by timestamp', () => {
      const mockData: SessionHistoryItem[] = [
        { timestamp: 1000, modelId: 'oldest' },
        { timestamp: 3000, modelId: 'newest' },
        { timestamp: 2000, modelId: 'middle' },
      ];
      (fs.existsSync as unknown as Mock).mockReturnValue(true);
      (fs.readFileSync as unknown as Mock).mockReturnValue(
        JSON.stringify(mockData)
      );

      const history = loadSessionHistory(2);
      expect(history.length).toBe(2);
      if (history[0]) expect(history[0].modelId).toBe('newest');
      if (history[1]) expect(history[1].modelId).toBe('middle');
    });

    it('should handle corrupt file gracefully', () => {
      (fs.existsSync as unknown as Mock).mockReturnValue(true);
      (fs.readFileSync as unknown as Mock).mockReturnValue('invalid-json');

      const history = loadSessionHistory();
      expect(history).toEqual([]);
    });
  });

  describe('addToSessionHistory', () => {
    it('should create config dir if missing', () => {
      (fs.existsSync as unknown as Mock).mockReturnValue(false);
      addToSessionHistory({ timestamp: 1000, modelId: 'test' });
      expect(fs.mkdirSync).toHaveBeenCalledWith(
        expect.stringContaining('.unicat'),
        { recursive: true }
      );
    });

    it('should append to existing history', () => {
      const existing: SessionHistoryItem[] = [
        { timestamp: 1000, modelId: 'old' },
      ];
      (fs.existsSync as unknown as Mock).mockReturnValue(true);
      (fs.readFileSync as unknown as Mock).mockReturnValue(
        JSON.stringify(existing)
      );

      const newItem = { timestamp: 2000, modelId: 'new' };
      addToSessionHistory(newItem);

      const writeCall = (fs.writeFileSync as unknown as Mock).mock.calls[0];
      if (writeCall) {
        const filePath = writeCall[0];
        const content = writeCall[1];
        expect(filePath).toContain('history.json');
        expect(content).toContain('"modelId": "new"');
      }
    });

    it('should enforce limit', () => {
      // Mock 50 items
      const existing: SessionHistoryItem[] = Array.from(
        { length: 50 },
        (_, i) => ({
          timestamp: i,
          modelId: `model-${i}`,
        })
      );
      (fs.existsSync as unknown as Mock).mockReturnValue(true);
      (fs.readFileSync as unknown as Mock).mockReturnValue(
        JSON.stringify(existing)
      );

      addToSessionHistory({ timestamp: 10000, modelId: 'newest' });

      // Or we can capture the args.
      const writeCall = (fs.writeFileSync as unknown as Mock).mock.calls[0];
      if (writeCall) {
        const writtenData = JSON.parse(writeCall[1] as string);
        expect(writtenData.length).toBe(50);
        expect(writtenData[0].modelId).toBe('newest'); // Should be first because sorted desc
      }
    });
  });
});
