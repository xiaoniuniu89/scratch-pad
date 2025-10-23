import { chat } from './openai-client';

async function test() {
  const response = await chat('Hello! What can you help me with?');
  console.log('AI:', response);
}

test();