import { GoogleGenerativeAI } from "@google/generative-ai";

// Get the API key from environment variables
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Initialize the GoogleGenerativeAI with the API key
const genAI = new GoogleGenerativeAI(API_KEY);

// Function to send a prompt to the model and get a response
export async function runChat(prompt) {
  // For text-only input, use the gemini-pro model
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

  // Start a chat session
  const chat = model.startChat();

  // Send the user's prompt
  const result = await chat.sendMessage(prompt);

  // Get the model's response
  const response = await result.response;
  const text = response.text();

  // Return the response text
  return text;
}