// External imports
import { useState } from "react";

// Internal imports
import "./UsernameModal.css";

/**
 * Modal prompting the user to enter a display name before joining
 * the chat for a picture's discussion.
 *
 * @param {Function} onSubmit called with the trimmed username on confirm
 */
function UsernameModal({ onSubmit }) {
  const [name, setName] = useState("");

  // ─── Handlers ───────────────────────────────────────────────
  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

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
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
        <button type="submit" className="btn-primary">
          Join Chat
        </button>
      </form>
    </div>
  );
}

export default UsernameModal;
