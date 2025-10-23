import { getDadJoke } from './tools';

console.log('Fetching a dad joke...\n');

getDadJoke()
  .then((joke: string | number) => {
    console.log('🎭 ' + joke);
  })
  .catch((error: unknown) => {
    console.error('Error:', error);
  });