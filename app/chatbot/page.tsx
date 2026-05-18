"use client";

import { useState } from "react";

export default function ChatbotPage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;

    setLoading(true);
    setReply("");

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await res.json();

      setReply(data.reply);

    } catch (error) {
      setReply("AI chatbot failed.");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">

      <div className="w-full max-w-3xl border border-gray-800 bg-gray-900/40 rounded-3xl p-10">

        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          AI Scam Assistant
        </h1>

        <p className="text-center text-gray-400 mt-4">
          Ask cybersecurity and scam prevention questions.
        </p>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something like: How to identify phishing emails?"
          className="w-full mt-8 h-40 rounded-2xl bg-black border border-gray-700 p-6 text-lg outline-none focus:border-cyan-500"
        />

        <button
          onClick={sendMessage}
          className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 font-semibold text-lg hover:scale-[1.02] transition duration-300"
        >
          Ask AI
        </button>

        {loading && (
          <div className="mt-6 text-center text-cyan-400 animate-pulse">
            AI is thinking...
          </div>
        )}

        {reply && (
          <div className="mt-8 border border-cyan-500/40 bg-cyan-500/10 rounded-2xl p-6 whitespace-pre-line">
            {reply}
          </div>
        )}

      </div>

    </main>
  );
}