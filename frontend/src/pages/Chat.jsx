import { useState } from "react";
import axios from "axios";
import "../Chat.css";

const API_BASE_URL = "http://127.0.0.1:8000";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Upload a document and ask a question.",
    },
  ]);

  const handleSend = async () => {
    if (!message.trim() && !file) return;

    const userMessage = {
      sender: "user",
      text: file ? `${message} 📎 ${file.name}` : message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsSending(true);

    try {
      // If a file is attached, upload it first
      if (file) {
        const formData = new FormData();
        formData.append("document", file);

        await axios.post(`${API_BASE_URL}/upload`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      // Send the chat message as plain JSON
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message: message,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: response.data.response,
        },
      ]);
    } catch (error) {
      console.error("Chat request failed:", error);

      const errorText =
        error.response?.data?.detail || "Unable to connect to the server.";

      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: errorText,
        },
      ]);
    } finally {
      setIsSending(false);
      setMessage("");
      setFile(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-page">
      <header className="header">
        <h2>Pandora Knowledge Guardian</h2>
      </header>

      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}

        {isSending && (
          <div className="message assistant typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>

      {file && (
        <div className="file-preview">
          <span>{file.name}</span>
          <button onClick={() => setFile(null)}>Remove</button>
        </div>
      )}

      <div className="input-area">
        <label className="attach-button">
          Attach
          <input
            type="file"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        <textarea
          placeholder="Type your question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isSending}
        />

        <button
          className="send-button"
          onClick={handleSend}
          disabled={isSending}
        >
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
