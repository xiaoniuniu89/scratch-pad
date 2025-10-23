import * as readline from 'readline';
import { chat } from './openai-client';
import { toolDefinitions } from './toolDefinitions';
import type { ChatMessageArray } from './types';

// System message + message history
const messages: ChatMessageArray = [
  { role: 'system', content: 'You are a helpful assistant. Keep responses clear and friendly.' }
];

// Maximum number of messages to remember (not counting system message)
const MAX_MESSAGES = 10;

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to keep only recent messages
function trimMemory(): void {
  // Keep system message (first one) + last MAX_MESSAGES messages
  if (messages.length > MAX_MESSAGES + 1) {
    const systemMessage = messages[0];
    const recentMessages = messages.slice(-MAX_MESSAGES);
    messages.length = 0;  // Clear array
    messages.push(systemMessage, ...recentMessages);
    
    console.log('💭 (Trimmed old messages to save memory)\n');
  }
}

// Main chat loop
async function chatLoop(): Promise<void> {
  rl.question('You: ', async (input) => {
    if (input.toLowerCase() === 'exit') {
      console.log('👋 Goodbye!');
      rl.close();
      return;
    }

    if (!input.trim()) {
      chatLoop();
      return;
    }

    // Add user message
    messages.push({ role: 'user', content: input });

    try {
      // Get AI response
      const response = await chat(messages);
      
      // Add assistant response
      messages.push({ role: 'assistant', content: response });
      
      console.log(`\nAI: ${response}\n`);
      
      // Trim old messages if needed
      trimMemory();
    } catch (error) {
      console.error('Error:', error);
    }

    chatLoop();
  });
}

console.log('🤖 Chat started! Type "exit" to quit.\n');
chatLoop();