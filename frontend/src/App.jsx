import { useState, useEffect, useRef } from "react";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8000";

export default function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const ws = useRef(null);
  const bottomRef = useRef(null);

  const join = () => {
  if (!username.trim()) return;
  ws.current = new WebSocket(`${WS_URL}/ws/${username}`);

  ws.current.onmessage = (event) => {
    if (event.data.startsWith("ERROR:")) {
      alert(event.data.replace("ERROR: ", ""));
      ws.current.close();
      return;
    }
    setJoined(true);
    setMessages((prev) => [...prev, event.data]);
  };

  ws.current.onclose = () => {
    setJoined(false);
  };
};


  const send = () => {
    if (!message.trim()) return;
    ws.current.send(message);
    setMessage("");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", color: "#e6edf3", fontFamily: "sans-serif", display: "flex", flexDirection: "column", alignItems: "center", padding: "2rem" }}>
      <h1 style={{ color: "#58a6ff", fontSize: "2rem", marginBottom: "0.5rem" }}>💬 ChatApp</h1>
      <p style={{ color: "#8b949e", marginBottom: "2rem" }}>Real Time Chat</p>

      {!joined ? (
        <div style={{ display: "flex", gap: "1rem" }}>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && join()}
            placeholder="Enter your name..."
            style={{ padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #30363d", background: "#161b22", color: "#e6edf3", fontSize: "1rem", width: "250px" }}
          />
          <button
            onClick={join}
            style={{ padding: "0.75rem 1.5rem", borderRadius: "8px", background: "#238636", color: "white", border: "none", fontSize: "1rem", cursor: "pointer" }}
          >
            Join Chat →
          </button>
        </div>
      ) : (
        <div style={{ width: "100%", maxWidth: "700px" }}>
          <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "1rem", height: "450px", overflowY: "auto", marginBottom: "1rem" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ padding: "0.5rem 0.75rem", marginBottom: "0.5rem", background: msg.startsWith(username + ":") ? "#1f3a1f" : "#21262d", borderRadius: "8px", color: msg.includes("joined") || msg.includes("left") ? "#f1c40f" : "#e6edf3", fontSize: "0.95rem" }}>
                {msg}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message..."
              style={{ flex: 1, padding: "0.75rem 1rem", borderRadius: "8px", border: "1px solid #30363d", background: "#161b22", color: "#e6edf3", fontSize: "1rem" }}
            />
            <button
              onClick={send}
              style={{ padding: "0.75rem 1.5rem", borderRadius: "8px", background: "#238636", color: "white", border: "none", fontSize: "1rem", cursor: "pointer" }}
            >
              Send →
            </button>
          </div>
          <p style={{ color: "#8b949e", fontSize: "0.85rem", marginTop: "0.75rem" }}>
            Logged in as <strong style={{ color: "#58a6ff" }}>{username}</strong> — open this page in another tab to test!
          </p>
        </div>
      )}
    </div>
  );
}