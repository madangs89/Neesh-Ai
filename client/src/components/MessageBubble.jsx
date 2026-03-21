const MessageBubble = ({ role, content }) => {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
          max-w-[75%] px-4 py-2 rounded-xl text-sm
          ${isUser
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-800"}
        `}
      >
        {content}
      </div>
    </div>
  );
};

export default MessageBubble;