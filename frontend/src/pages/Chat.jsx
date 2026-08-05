import { useState } from "react";
import "../Chat.css";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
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
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const formData = new FormData();
    formData.append("message", message);

    if (file) {
      formData.append("document", file);
    }

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: data.response,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: "Unable to connect to the server.",
        },
      ]);
    }

    setMessage("");
    setFile(null);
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
          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {file && (
        <div className="file-preview">
          <span>{file.name}</span>

          <button onClick={() => setFile(null)}>
            Remove
          </button>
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
        />

        <button
          className="send-button"
          onClick={handleSend}
        >
          Send
        </button>

      </div>
    </div>
  );
}