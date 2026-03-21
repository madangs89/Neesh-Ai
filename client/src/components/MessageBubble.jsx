import { useState } from "react";

const getConfidence = (score) => {
  if (score > 0.8) return "High";
  if (score > 0.6) return "Medium";
  return "Low";
};

const MessageBubble = ({ role, content, sources, confidence }) => {
  const isUser = role === "user";
  const [showSources, setShowSources] = useState(false);

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div className="max-w-[75%] space-y-2">
        {/* MESSAGE */}
        <div
          className={`
            px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
            ${
              isUser
                ? "bg-blue-500 text-white rounded-br-md"
                : "bg-white border border-gray-200 text-gray-800 rounded-bl-md"
            }
          `}
        >
          {content}
        </div>

        {/* BOT EXTRA INFO */}
        {!isUser && (
          <div className="space-y-2">
            {/* CONFIDENCE */}
            {confidence && (
              <div className="text-xs text-gray-500">
                Confidence:{" "}
                <span className="font-medium text-gray-700">
                  {Math.round(confidence)}%
                </span>
              </div>
            )}

            {/* SOURCES TOGGLE */}
            {sources?.length > 0 && (
              <div>
                <button
                  onClick={() => setShowSources((prev) => !prev)}
                  className="text-xs text-blue-500 hover:underline"
                >
                  {showSources
                    ? "Hide sources"
                    : `View sources (${sources.length})`}
                </button>

                {/* SOURCES LIST */}
                {showSources && (
                  <div className="mt-2 space-y-2">
                    {sources
                      .sort((a, b) => b.score - a.score)
                      .slice(0, 3)
                      .map((s, i) => (
                        <div
                          key={i}
                          className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-xs"
                        >
                          {/* SOURCE TEXT */}
                          <div className="text-gray-700">
                            {s.content.slice(0, 160)}...
                          </div>

                          {/* SCORE */}
                          <div className="flex justify-between mt-2 text-gray-400">
                            <span>{getConfidence(s.score)}</span>
                            <span>{Math.round(s.score * 100)}%</span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
