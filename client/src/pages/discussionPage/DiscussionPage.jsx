// External imports
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

// Internal imports
import { fetchPictureById } from "../../api/pictures.js";
import { useChatSocket } from "../../hooks/useChatSocket.js";
import PictureDetails from "../../components/discussion/picturedetails/PictureDetails.jsx";
import ChatWindow from "../../components/discussion/chatwindow/ChatWindow.jsx";
import "./DiscussionPage.css";

/**
 * Picture discussion page: shows the selected picture and a live chat
 * scoped to that picture via WebSocket. Chat stays locked behind a
 * blurred overlay until the user sets a display name.
 */
function DiscussionPage() {
  const { id } = useParams();
  const [picture, setPicture] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [username, setUsername] = useState(null);

  const { messages, sendMessage } = useChatSocket(id, username);

  // ─── Fetch the picture on mount / id change ───────────────────
  useEffect(() => {
    let isMounted = true;

    async function loadPicture() {
      try {
        const data = await fetchPictureById(id);
        if (isMounted) {
          setPicture(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load picture");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadPicture();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return <p className="status-message">Loading picture...</p>;
  }

  if (error || !picture) {
    return (
      <p className="status-message error">{error || "Picture not found"}</p>
    );
  }

  return (
    <div className="discussion-page">
      <Link to="/" className="back-link">
        ← Back to gallery
      </Link>
      <div className="discussion-content">
        <PictureDetails picture={picture} />
        <ChatWindow
          messages={messages}
          onSend={sendMessage}
          currentUser={username}
          onSetUsername={setUsername}
        />
      </div>
    </div>
  );
}

export default DiscussionPage;
