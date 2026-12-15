
import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 Welcome! How can I help you today?"
    }
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  // Automatically scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Bot response
  const getBotResponse = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! 👋 Nice to meet you. How can I help you?";
    } else if (msg.includes("name")) {
      return "I am your React chatbot assistant! 🤖";
    } else if (msg.includes("help")) {
      return "Sure! 😊 Tell me what you need help with.";
    } else if (msg.includes("thank")) {
      return "You're welcome! Have a wonderful day! ❤️";
    } else if (msg.includes("bye")) {
      return "Goodbye! See you again! 👋";
    } else {
      return "That's interesting! 😊 I received your message. Can you tell me more?";
    }
  };

  // Letter-by-letter typing animation
  const typeMessage = async (text, messageIndex) => {
    for (let i = 1; i <= text.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 30));

      setMessages((prev) =>
        prev.map((msg, index) =>
          index === messageIndex
            ? { ...msg, text: text.substring(0, i) }
            : msg
        )
      );
    }

    setIsTyping(false);
  };

  // Send message
  const handleSend = async () => {
    const userMessage = input.trim();

    if (!userMessage || isTyping) return;

    const botReply = getBotResponse(userMessage);
    const botIndex = messages.length + 1;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
      { sender: "bot", text: "" }
    ]);

    setInput("");
    setIsTyping(true);

    await typeMessage(botReply, botIndex);
  };

  return (
    <div className="page">

      <h1>Welcome to My Website ✨</h1>
      <p>Explore our website and chat with us!</p>

      {/* Floating Chat Icon */}
      <button
        className="chat-icon"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "💬"}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="chat-box">

          {/* Header */}
          <div className="chat-header">
            <div>
              <h3>🤖 My Chatbot</h3>
              <span>● Online</span>
            </div>

            <button
              className="close-btn"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="chat-messages">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.sender}`}
              >
                {msg.text}
                {msg.sender === "bot" &&
                  isTyping &&
                  index === messages.length - 1 && (
                    <span className="cursor">|</span>
                  )}
              </div>
            ))}

            <div ref={bottomRef}></div>

          </div>

          {/* Input Area */}
          <div className="chat-input">

            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              disabled={isTyping}
            />

            <button
              onClick={handleSend}
              disabled={isTyping || !input.trim()}
            >
              ➤
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;
