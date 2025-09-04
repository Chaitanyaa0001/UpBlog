"use client";

import { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/general/Sidebar";
import { FiSend } from "react-icons/fi";

export default function AiRote() {
  const [messages, setMessages] = useState<{ from: "user" | "bot"; text: string }[]>([]);
  const [input, setInput] = useState("");
  const chatContainerRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { from: "user", text: input }]);

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: `You said: "${input}". This is a simulated response.` },
      ]);
    }, 800);

    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <main className="min-h-screen bg-[#151f31] text-gray-100 md:ml-64 flex">
      <Sidebar />

      {/* Chat Area */}
      <div className="flex-1 flex flex-col h-screen p-6">
        <h1 className="text-3xl font-bold text-[#2B7FFF] mb-2">AI Chatbot</h1>
        <p className="text-gray-400 mb-4">Ask anything and get instant responses!</p>

        {/* Chat Container */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto bg-[#1f2b45] rounded-2xl p-4 flex flex-col gap-4 shadow-inner"
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-xs break-words ${
                  msg.from === "user" ? "bg-[#2B7FFF] text-white" : "bg-gray-700 text-gray-100"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input at Bottom */}
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="flex-1 rounded-2xl px-4 py-3 bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] text-gray-100"
          />
          <button
            type="button"
            onClick={handleSend}
            className="bg-[#2B7FFF] hover:bg-blue-600 rounded-2xl px-4 py-3 flex items-center justify-center transition"
          >send
            <FiSend size={20} color="white" />
          </button>
        </div>
      </div>
    </main>
  );
}
