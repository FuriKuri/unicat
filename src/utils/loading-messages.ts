export const loadingMessages = [
  'Goblins searching for tokens...',
  'Trading tokens for crypto...',
  'Mining meaning from bits...',
  'Convincing the AI to cooperate...',
  'Fetching more GPU power...',
  'Decentralizing the narrative...',
  'Calculating the hash rate of humor...',
  'Waiting for the blockchain to confirm...',
  'Summoning digital spirits...',
  'Polishing the pixels...',
  'Compressing knowledge into wisdom...',
  'Debugging reality...',
];

export function getRandomLoadingMessage(): string {
  if (loadingMessages.length === 0) {
    return 'Thinking...';
  }
  const randomIndex = Math.floor(Math.random() * loadingMessages.length);
  return loadingMessages[randomIndex] ?? 'Thinking...';
}
