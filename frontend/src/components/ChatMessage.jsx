export default function ChatMessage({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "15px",
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: "12px",
          borderRadius: "12px",
          backgroundColor: isUser ? "#2563eb" : "#e5e7eb",
          color: isUser ? "#fff" : "#000",
        }}
      >
        <strong>{isUser ? "You" : "Guardian AI"}</strong>

        <p style={{ marginTop: "6px" }}>{text}</p>
      </div>
    </div>
  );
}