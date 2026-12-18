
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const question = message.trim();

    if (!question || loading) return;

    const history = messages.map((item) => ({
      role: item.role,
      content: item.content,
    }));

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
    ]);

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Une erreur est survenue.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de contacter Yrobot AI."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-4xl overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="bg-[#101812] px-6 py-5 text-white">
        <p className="text-sm font-semibold tracking-widest text-green-500">
          YROBOT AI
        </p>
        <h2 className="mt-1 text-xl font-bold">
          Assistant technique
        </h2>
        <p className="mt-1 text-sm text-gray-300">
          Automatique, robotique, MATLAB, aéronautique et ingénierie.
        </p>
      </div>

      <div className="min-h-[350px] max-h-[550px] space-y-4 overflow-y-auto bg-[#F4F7F3] p-5">
        {messages.length === 0 && (
          <div className="py-16 text-center">
            <h3 className="text-lg font-semibold text-[#101812]">
              Posez votre question technique
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Yrobot AI vous accompagne dans vos apprentissages et vos projets.
            </p>
          </div>
        )}

        {messages.map((item, index) => (
          <div
            key={index}
            className={`flex ${
              item.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-wrap px-4 py-3 text-sm leading-7 ${
                item.role === "user"
                  ? "bg-green-700 text-white"
                  : "border border-gray-200 bg-white text-[#101812]"
              }`}
            >
              {item.content}
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-sm text-gray-500">
            Yrobot AI prépare sa réponse...
          </p>
        )}

        {error && (
          <p className="bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>

      <form onSubmit={sendMessage} className="flex gap-3 border-t border-gray-200 p-4">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Écrivez votre question technique..."
          disabled={loading}
          className="min-w-0 flex-1 border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600"
        />

        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Envoyer
        </button>
      </form>
    </section>
  );
}