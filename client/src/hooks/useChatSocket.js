// External imports
import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Base URL for the Art Talks WebSocket server.
 */
const WS_URL = "ws://localhost:4000";

/**
 * Connects to the chat WebSocket for a given picture, joins its room,
 * and exposes incoming messages plus a function to send new ones.
 * Waits until both pictureId and author are set before connecting.
 *
 * @param {string|number} pictureId
 * @param {string|null} author display name attached to sent messages
 * @returns {{
 *   messages: Array,
 *   sendMessage: Function,
 *   isConnected: boolean
 * }}
 */
export function useChatSocket(pictureId, author) {
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef(null);

  // ─── Connect + join room ──────────────────────────────────────
  useEffect(() => {
    if (!pictureId || !author) return;

    const socket = new WebSocket(WS_URL);
    socketRef.current = socket;

    socket.onopen = () => {
      setIsConnected(true);
      socket.send(JSON.stringify({ type: "join", pictureId }));
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "history") {
        setMessages(data.messages);
        return;
      }

      if (data.type === "message") {
        setMessages((prev) => [...prev, data]);
      }
    };

    socket.onclose = () => {
      setIsConnected(false);
    };

    return () => {
      socket.close();
    };
  }, [pictureId, author]);

  // ─── Send message ──────────────────────────────────────────────
  /**
   * Sends a chat message through the socket and appends it locally
   * (optimistic update, since the server only broadcasts to others).
   */
  const sendMessage = useCallback(
    (text) => {
      const socket = socketRef.current;
      if (!socket || socket.readyState !== WebSocket.OPEN || !text.trim()) {
        return;
      }

      const message = {
        type: "message",
        pictureId,
        author,
        text: text.trim(),
        timestamp: Date.now(),
      };

      socket.send(JSON.stringify(message));
      setMessages((prev) => [...prev, message]);
    },
    [pictureId, author],
  );

  return { messages, sendMessage, isConnected };
}
