"use client";
import { useState, useRef, useEffect } from "react";
import { SendLogo } from "../../../icon";

interface ChatModalProps {
  onClose: () => void;
}

interface Message {
  sender: "user" | "bot";
  text: string;
}

export const ChatModal = ({ onClose }: ChatModalProps) => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const key = process.env.GEMINI_KEY;
  console.log(key, "here is token");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });

      const data = await res.json();
      setLoading(false);

      if (data.reply) {
        setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "I couldn't process that." },
        ]);
      }
    } catch (err) {
      setLoading(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Server error." },
      ]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-[400px] h-[500px] rounded-lg shadow-lg flex flex-col border border-gray-300">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold text-black">Chat Assistant</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 border border-gray-400 w-7 rounded-full"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-2 rounded-lg max-w-[70%] ${
                  msg.sender === "user"
                    ? "bg-black text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-300 text-gray-600 p-2 rounded-lg animate-pulse">
                Thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t flex gap-2">
          <input
            type="text"
            placeholder="Type message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 border rounded-md p-2 text-black"
          />
          <button
            onClick={sendMessage}
            className="bg-black text-white w-10 h-10 rounded-md flex justify-center items-center cursor-pointer hover:bg-gray-800 transition-colors"
          >
            <SendLogo />
          </button>
        </div>
      </div>
    </div>
  );
};
