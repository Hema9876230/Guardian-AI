import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import ChatMessage from "../components/ChatMessage";
import TypingIndicator from "../components/TypingIndicator";
import "../styles/Chat.css";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Load previous chat
  useEffect(() => {
    const saved = localStorage.getItem("recentChat");
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  // Save chat whenever messages change
  useEffect(() => {
    localStorage.setItem("recentChat", JSON.stringify(messages));
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const currentMessage = message;

    const userMessage = {
      sender: "user",
      text: currentMessage,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const res = await api.post("/chat/", {
        message: currentMessage,
      });

      const aiMessage = {
        sender: "ai",
        text: res.data.response,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "⚠️ Unable to get response from Guardian AI.",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    if (!window.confirm("Clear this conversation?")) return;
    setMessages([]);
    localStorage.removeItem("recentChat");
  };

  return (
    <div className="chat-page">
      <div className="chat-container">
        <div className="chat-header">
          <div>
            <h1>Guardian AI Chat</h1>
            <p>Ask anything — Guardian AI is here to help.</p>
          </div>

          {messages.length > 0 && (
            <button className="btn btn-secondary" onClick={clearChat}>
              Clear Chat
            </button>
          )}
        </div>

        <div className="chat-window">
          {messages.length === 0 && (
            <div className="chat-empty">
              <div className="chat-empty-icon">💬</div>
              <h3>Start a conversation</h3>
              <p>Type a message below to begin chatting with Guardian AI.</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <ChatMessage key={index} sender={msg.sender} text={msg.text} />
          ))}

          {loading && <TypingIndicator />}

          <div ref={bottomRef}></div>
        </div>

        <div className="chat-input-row">
          <input
            ref={inputRef}
            className="chat-input"
            placeholder="Ask Guardian AI anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            autoFocus
          />

          <button
            className="btn btn-primary chat-send-btn"
            onClick={sendMessage}
            disabled={loading || !message.trim()}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}