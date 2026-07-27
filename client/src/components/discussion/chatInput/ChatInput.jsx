// External imports
import { useState } from "react";

// Internal imports
import "./ChatInput.css";

/**
 * Text input + submit button for composing a new chat message.
 *
 * @param {Function} onSend called with the message text on submit
 */
function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  // ─── Handlers ───────────────────────────────────────────────
  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    onSend(text);
    setText("");
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="btn-primary">
        Send
      </button>
    </form>
  );
}

export default ChatInput;
