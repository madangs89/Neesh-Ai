import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const ChatArea = ({ messages, loading, docName }) => {
  const ref = useRef();

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto min-h-0 py-4 space-y-4 pr-1 scrollbar-hide">
      {messages.length === 0 && (
        <div className="text-center text-gray-400 mt-20">
          {docName
            ? "Ask something about your document"
            : "Upload a document to start"}
        </div>
      )}

      {messages.map((m, i) => (
        <MessageBubble key={i} {...m} />
      ))}

      {loading && <div className="text-sm text-gray-400">Thinking...</div>}

      <div ref={ref} />
    </div>
  );
};

export default ChatArea;
