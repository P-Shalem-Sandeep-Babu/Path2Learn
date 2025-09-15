import React, { useState } from 'react';
import '../styles/main.css';

const AIChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = { text: input, sender: 'user' };
    setMessages([...messages, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response (in a real app, this would call an API)
    setTimeout(() => {
      const aiResponses = [
        "I understand your question about learning. Here's what I recommend...",
        "That's a great question! Based on your curriculum, you should focus on...",
        "I can help with that. The key concepts you need to understand are...",
        "For your grade level, the important topics to review are..."
      ];
      const aiMessage = { 
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)], 
        sender: 'ai' 
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="ai-chatbot">
      <div className="chat-header">
        <h4>AI Learning Assistant</h4>
        <p>Ask me anything about your studies</p>
      </div>
      
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <p>Hi there! I'm your AI learning assistant. How can I help you with your studies today?</p>
            <div className="suggested-questions">
              <p>Try asking:</p>
              <button className="suggestion-btn" onClick={() => setInput("Explain algebraic equations")}>
                Explain algebraic equations
              </button>
              <button className="suggestion-btn" onClick={() => setInput("Help with science homework")}>
                Help with science homework
              </button>
              <button className="suggestion-btn" onClick={() => setInput("Create a study plan for math")}>
                Create a study plan for math
              </button>
            </div>
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={index} className={`message ${message.sender}`}>
              <div className="message-content">
                {message.text}
              </div>
            </div>
          ))
        )}
        
        {isLoading && (
          <div className="message ai">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <form onSubmit={handleSendMessage} className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
        />
        <button type="submit" disabled={isLoading}>
          <i className="fas fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );
};

export default AIChatBot;