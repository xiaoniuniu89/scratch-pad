import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Message type
type Message = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

// Chat function with conversation history
export async function chat(messages: Message[]): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages
  });

  return response.choices[0].message.content || 'No response';
}