
import type { CalculatorOperation, DadJokeResponse, ToolResult, APIError } from './types';

export function calculator(
  a: string | number, 
  b: string | number, 
  operation: CalculatorOperation
): ToolResult {
  const numA = Number(a);
  const numB = Number(b);
  
  switch (operation) {
    case 'add':
      return numA + numB;
    case 'subtract':
      return numA - numB;
    case 'multiply':
      return numA * numB;
    case 'divide':
      if (numB === 0) {
        return "Error: Cannot divide by zero";
      }
      return numA / numB;
    default:
      return `Error: Unknown operation '${operation}'`;
  }
}

/**
 * Fetches a random dad joke from the icanhazdadjoke API
 */
export async function getDadJoke(): Promise<ToolResult> {
  try {
    const response = await fetch('https://icanhazdadjoke.com/', {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'My AI Agent Tutorial (https://github.com/yourusername/tutorial)'
      }
    });
    
    if (!response.ok) {
      return `Error: Failed to fetch joke (${response.status})`;
    }
    
    const data = await response.json() as DadJokeResponse;
    return data.joke;

  } catch (error: unknown) {
    const apiError = error as APIError;
    if (apiError.message) {
      return `Error: ${apiError.message}`;
    }
    return `Error: ${String(error)}`;
  }
}
