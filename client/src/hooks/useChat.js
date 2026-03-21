import { useState } from "react";
import { sendMessage } from "../services/api";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const ask = async (query) => {
    if (!query.trim()) return;

    const userMsg = { role: "user", content: query };
    setMessages((prev) => [...prev, userMsg]);
    setQuestions((prev) => [...prev, query]);
    setLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.content }],
      }));

      const data = await sendMessage(query, history);
      const botMsg = {
        role: "model",
        content: data.answer || "It is not clearly defined in the document.",
        sources: data.sources || [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "model", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMessages([]);
    setQuestions([]);
  };

  return { messages, questions, loading, ask, reset };
};
