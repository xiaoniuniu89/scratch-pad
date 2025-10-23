import OpenAI from 'openai';
import { toolDefinitions } from './toolDefinitions';
import { calculator, getDadJoke } from './tools';
import type { 
  ChatMessageArray, 
  AssistantMessageWithTools, 
  ToolResult, 
  CalculatorArgs 
} from './types';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Chat with the AI, now with tool support!
 */
export async function chat(messages: ChatMessageArray): Promise<string> {
  // Step 1: Send the chat with available tools
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: messages,
    tools: toolDefinitions,  // 👈 Tell OpenAI about our tools!
  });

  const aiMessage = response.choices[0]?.message;
  
  if (!aiMessage) {
    throw new Error('No response received from OpenAI');
  }
  
  // Step 2: Check if AI wants to use a tool
  if (aiMessage.tool_calls && aiMessage.tool_calls.length > 0) {
    // AI wants to use tools! We need to handle that
    return await handleToolCalls(messages, aiMessage as AssistantMessageWithTools);
  }
  
  // Step 3: No tools needed, just return the response
  return aiMessage.content || 'No response content';
}

/**
 * Handles when the AI wants to call tools
 */
async function handleToolCalls(
  messages: ChatMessageArray, 
  aiMessage: AssistantMessageWithTools
): Promise<string> {
  // Add the AI's message (with tool calls) to history
  messages.push(aiMessage);
  
  // Execute each tool call
  for (const toolCall of aiMessage.tool_calls) {
    if (toolCall.type === 'function' && toolCall.function) {
      const functionName = toolCall.function.name;
      const functionArgs = JSON.parse(toolCall.function.arguments);
      
      console.log(`\n🔧 AI is calling tool: ${functionName}`);
      console.log(`📝 Arguments:`, functionArgs);
      
      // Execute the appropriate tool
      const result = await executeToolCall(functionName, functionArgs);
      
      console.log(`✅ Tool result: ${result}\n`);
      
      // Add the tool result to messages
      messages.push({
        role: 'tool',
        tool_call_id: toolCall.id,
        content: String(result)
      });
    }
  }
  
  // Send the tool results back to OpenAI for a final response
  const finalResponse = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: messages
  });
  
  return finalResponse.choices[0]?.message?.content || 'No response content';
}

/**
 * Executes the actual tool function
 */
async function executeToolCall(
  functionName: string, 
  args: Record<string, unknown>
): Promise<ToolResult> {
  switch (functionName) {
    case 'calculator': {
      const calcArgs = args as unknown as CalculatorArgs;
      return calculator(calcArgs.a, calcArgs.b, calcArgs.operation);
    }
      
    case 'get_dad_joke':
      return await getDadJoke();
      
    default:
      return `Error: Unknown tool '${functionName}'`;
  }
}