import { useState } from "react";

const ChatInput = ({ onSend, disabled }) => {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="sticky bottom-0 bg-white py-3 border-t">
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          disabled={disabled}
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
          placeholder="Ask something..."
        />
        <button
          onClick={send}
          className="bg-blue-500 text-white px-4 rounded-lg text-sm"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInput;