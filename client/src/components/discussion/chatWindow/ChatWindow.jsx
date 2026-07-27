// External imports
import { useRef, useEffect } from "react";

// Internal imports
import ChatMessage from "../chatmessage/ChatMessage.jsx";
import ChatInput from "../chatinput/ChatInput.jsx";
import UsernameModal from "../usernameModal/UsernameModal.jsx";
import "./ChatWindow.css";

/**
 * Chat panel showing the message history and an input to send new ones.
 * Auto-scrolls to the latest message when the list updates.
 * Blurred and disabled until the user sets a display name via the modal.
 *
 * @param {Array} messages list of message objects
 * @param {Function} onSend called with message text when the user submits
 * @param {string|null} currentUser display name of the current user, or
 *   null if not set yet
 * @param {Function} onSetUsername called with the chosen name when the
 *   user submits the join-chat modal
 */
function ChatWindow({ messages, onSend, currentUser, onSetUsername }) {
  const bottomRef = useRef(null);
  const hasUsername = Boolean(currentUser);

  // ─── Auto-scroll on new message ───────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-window">
      <div className={`chat-panel ${hasUsername ? "" : "chat-panel-locked"}`}>
        <div className="chat-messages">
          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
              isOwn={message.author === currentUser}
            />
          ))}
          <div ref={bottomRef} />
        </div>
        <ChatInput onSend={onSend} />
      </div>

      {!hasUsername && <UsernameModal onSubmit={onSetUsername} />}
    </div>
  );
}

export default ChatWindow;
