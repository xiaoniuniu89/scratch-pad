import OpenAI from "openai";

export const toolDefinitions: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "calculator",
      description: "Performs basic math operations like add, subtract, multiply, and divide",
      parameters: {
        type: "object",
        properties: {
          a: {
            type: "number",
            description: "The first number"
          },
          b: {
            type: "number",
            description: "The second number"
          },
          operation: {
            type: "string",
            enum: ["add", "subtract", "multiply", "divide"],
            description: "The math operation to perform"
          }
        },
        required: ["a", "b", "operation"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_dad_joke",
      description: "Fetches a random dad joke from the internet. Use this when the user asks for a joke, wants to laugh, or needs cheering up.",
      parameters: {
        type: "object",
        properties: {},
        required: []
      }
    }
  }
];