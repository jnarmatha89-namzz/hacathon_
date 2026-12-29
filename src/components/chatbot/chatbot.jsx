import { useState } from "react";
import { MessageCircle, X, Send, Bot, User, LoaderCircle } from "lucide-react";
import "./Chatbot.css";

const API_URL = "https://hacathon-p8lg.onrender.com/api/chat";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! 👋 Welcome to Hackathon Idea Building. I'm your AI assistant. Ask me anything about hackathons, projects, teamwork or presentations!"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    const question = input.trim();

    if (!question || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", text: question }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get AI response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply
        }
      ]);

    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "Sorry! Unable to connect to AI. Please check whether the backend is running and try again."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">

      {!isOpen && (
        <button
          className="chatbot-floating-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI chatbot"
        >
          <MessageCircle size={27} />
          <span className="chatbot-notification"></span>
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">

          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">
                <Bot size={24} />
              </div>

              <div>
                <h3>Hackathon AI Assistant</h3>
                <p>Here to help you learn</p>
              </div>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={22} />
            </button>
          </div>

          <div className="chatbot-messages">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-message ${
                  message.role === "user" ? "user-message" : "bot-message"
                }`}
              >
                <div className="message-avatar">
                  {message.role === "user" ? (
                    <User size={17} />
                  ) : (
                    <Bot size={17} />
                  )}
                </div>

                <div className="message-text">
                  {message.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chatbot-message bot-message">
                <div className="message-avatar">
                  <Bot size={17} />
                </div>

                <div className="typing-indicator">
                  <LoaderCircle size={17} className="chatbot-loader" />
                  Thinking...
                </div>
              </div>
            )}

          </div>

          <div className="chatbot-input-area">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your hackathon question..."
              rows={1}
              disabled={loading}
            />

            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </div>

          <p className="chatbot-footer">
            Powered by Gemini AI
          </p>

        </div>
      )}

    </div>
  );
}