import { useState } from 'react';
import { runChat } from './gemini'; // Import the runChat function
import './App.css'; // We will create this CSS file next

function App() {
  const [prompt, setPrompt] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return; // Don't send empty messages

    // Add user's message to chat history
    const userMessage = { role: 'user', parts: [{ text: prompt }] };
    setChatHistory((prev) => [...prev, userMessage]);

    setIsLoading(true);
    const userPrompt = prompt;
    setPrompt(''); // Clear the input field

    try {
      // Get AI response from Gemini
      const aiResponse = await runChat(userPrompt);
      const modelMessage = { role: 'model', parts: [{ text: aiResponse }] };
      setChatHistory((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error("Error fetching AI response:", error);
      const errorMessage = { role: 'model', parts: [{ text: 'Something went wrong. Please try again.' }] };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Gemini AI Chatbot</h1>
      <div className="chat-window">
        {chatHistory.map((message, index) => (
          <div key={index} className={`message ${message.role}`}>
            <p>{message.parts[0].text}</p>
          </div>
        ))}
        {isLoading && (
          <div className="message model">
            <p className="loading-dots">
              <span>.</span><span>.</span><span>.</span>
            </p>
          </div>
        )}
      </div>
      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask me anything..."
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>Send</button>
      </form>
    </div>
  );
}

export default App;