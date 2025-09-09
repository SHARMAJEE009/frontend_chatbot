import { useState } from "react";
import { postChat } from "../api";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMsg]);

    try {
      const res = await postChat(input);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: res.data.reply }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error connecting to server" }
      ]);
    }

    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 w-80 bg-white rounded-2xl shadow-lg">
      <div className="p-3 h-64 overflow-y-auto">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`my-2 ${m.sender === "bot" ? "text-blue-600" : "text-black"}`}
          >
            <b>{m.sender}:</b> {m.text}
          </div>
        ))}
      </div>
      <div className="flex p-2">
        <input
          className="flex-1 border rounded p-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="ml-2 bg-blue-500 text-white px-3 rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}
