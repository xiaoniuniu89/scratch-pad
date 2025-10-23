import type OpenAI from 'openai';

// Use OpenAI's built-in types for messages
export type ChatMessageArray = OpenAI.Chat.Completions.ChatCompletionMessageParam[];

// For our internal use, create a type that represents assistant messages with tool calls
export type AssistantMessageWithTools = OpenAI.Chat.Completions.ChatCompletionAssistantMessageParam & {
  tool_calls: OpenAI.Chat.Completions.ChatCompletionMessageToolCall[];
};

// Tool function types
export type CalculatorOperation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface CalculatorArgs {
  a: number;
  b: number;
  operation: CalculatorOperation;
}

export interface DadJokeResponse {
  id: string;
  joke: string;
  status: number;
}

// Tool execution result types
export type ToolResult = string | number;

export interface ToolCallHandler {
  calculator: (args: CalculatorArgs) => ToolResult;
  get_dad_joke: () => Promise<ToolResult>;
}

// Function types
export type ChatFunction = (messages: ChatMessageArray) => Promise<string>;
export type ToolExecutor = (functionName: string, args: Record<string, unknown>) => Promise<ToolResult>;

// Error types
export interface APIError extends Error {
  status?: number;
  response?: {
    status: number;
    statusText: string;
  };
}