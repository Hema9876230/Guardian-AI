import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/ChatHistory.css";

export default function ChatHistory() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchHistory = async () => {
    setError("");
    try {
      const res = await api.get("/chat/history");
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to fetch chat history:", err);
      setError("Couldn't load your chat history. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const deleteChat = async (id) => {
    if (!window.confirm("Delete this chat? This cannot be undone.")) return;

    setDeletingId(id);
    try {
      await api.delete(`/chat/${id}`);
      setHistory((prev) => prev.filter((chat) => chat.id !== id));
    } catch (err) {
      console.error("Failed to delete chat:", err);
      alert("Failed to delete chat. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="history-page">
      <div className="history-container">
        <div className="page-heading">
          <div>
            <h1>Chat History</h1>
            <p>Review and manage your past conversations.</p>
          </div>
        </div>

        {error && <div className="inline-message inline-message--error">{error}</div>}

        {isLoading ? (
          <div className="state-message">Loading your chats...</div>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💬</div>
            <h3>No chats yet</h3>
            <p>Start a conversation and it'll show up here.</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((chat) => (
              <div key={chat.id} className="history-card">
                <div className="history-block">
                  <span className="history-label">Question</span>
                  <p className="history-text">{chat.question}</p>
                </div>

                <div className="history-block">
                  <span className="history-label">Answer</span>
                  <p className="history-text">{chat.answer}</p>
                </div>

                <div className="history-actions">
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteChat(chat.id)}
                    disabled={deletingId === chat.id}
                  >
                    {deletingId === chat.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}