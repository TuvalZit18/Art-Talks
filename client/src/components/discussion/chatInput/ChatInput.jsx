// External imports
import { useState } from "react";

// Internal imports
import "./ChatInput.css";

const MAX_MESSAGE_LENGTH = 200;

/**
 * Text input + submit button for composing a new chat message.
 *
 * @param {Function} onSend called with the message text on submit
 */
function ChatInput({ onSend }) {
  const [text, setText] = useState("");
  const [limitReached, setLimitReached] = useState(false);

  const trimmed = text.trim();
  const canSubmit = trimmed.length > 0;

  function handleChange(e) {
    const value = e.target.value;

    if (value.length <= MAX_MESSAGE_LENGTH) {
      setText(value);
      setLimitReached(false);
    } else {
      setLimitReached(true);

      setTimeout(() => {
        setLimitReached(false);
      }, 250);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!canSubmit) return;

    onSend(trimmed);
    setText("");
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <div className="chat-input-field">
        <input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={handleChange}
          className={limitReached ? "input-limit" : ""}
        />

        <div className="chat-counter">
          {text.length}/{MAX_MESSAGE_LENGTH}
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={!canSubmit}>
        Send
      </button>
    </form>
  );
}

export default ChatInput;
