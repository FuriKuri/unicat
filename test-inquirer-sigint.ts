import { input } from '@inquirer/prompts';

process.on('SIGINT', () => {
  console.log('Caught SIGINT globally');
  process.exit(0);
});

async function main() {
  console.log('Starting prompt...');
  try {
    const answer = await input({ message: 'Type something (or Ctrl+C):' });
    console.log('Answer:', answer);
  } catch (error) {
    console.log('Caught error in main:', error);
  }
}

main();
