// External imports
import { useState } from "react";

// Internal imports
import "./UsernameModal.css";

const MAX_USERNAME_LENGTH = 25;

/**
 * Modal prompting the user to enter a display name before joining
 * the chat for a picture's discussion.
 *
 * @param {Function} onSubmit called with the trimmed username on confirm
 */
function UsernameModal({ onSubmit }) {
  const [name, setName] = useState("");
  const [limitReached, setLimitReached] = useState(false);

  const trimmed = name.trim();
  const canSubmit = trimmed.length > 0;

  function handleChange(e) {
    const value = e.target.value;

    if (value.length <= MAX_USERNAME_LENGTH) {
      setName(value);
      setLimitReached(false);
    } else {
      setLimitReached(true);

      // Remove the red glow after a short time
      setTimeout(() => setLimitReached(false), 250);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!canSubmit) return;

    onSubmit(trimmed);
  }

  return (
    <div className="username-modal-overlay">
      <form className="username-modal" onSubmit={handleSubmit}>
        <h3>Join the discussion</h3>
        <p>Enter a display name to start chatting.</p>

        <input
          type="text"
          placeholder="Your name..."
          value={name}
          onChange={handleChange}
          className={limitReached ? "input-limit" : ""}
          autoFocus
        />

        <div className="username-counter">
          {name.length}/{MAX_USERNAME_LENGTH}
        </div>

        <button type="submit" className="btn-primary" disabled={!canSubmit}>
          Join Chat
        </button>
      </form>
    </div>
  );
}

export default UsernameModal;
