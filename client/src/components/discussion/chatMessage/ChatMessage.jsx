// External imports
import { memo } from "react";

// Internal imports
import "./ChatMessage.css";

/**
 * Renders a single chat message with its author and text.
 * Styled differently depending on whether the current user sent it.
 * Memoized so existing messages don't re-render when new ones arrive.
 *
 * @param {Object} message message object with author, text, timestamp
 * @param {boolean} isOwn whether this message was sent by the current user
 */
function ChatMessage({ message, isOwn }) {
  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`chat-message ${isOwn ? "chat-message-own" : ""}`}>
      <span className="chat-author">{message.author}</span>
      <span className="chat-time">{time}</span>
      <p className="chat-text">{message.text}</p>
    </div>
  );
}

export default memo(ChatMessage);
